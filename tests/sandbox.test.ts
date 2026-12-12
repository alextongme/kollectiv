import { calls, reset, returns } from "./helpers/fake-prisma";
import { beforeEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import bcrypt from "bcryptjs";
import { authOptions } from "../lib/auth";
import { viewerOf, visibleArtists, visiblePosts } from "../lib/sandbox";

// The fake Prisma client does not run queries, so these tests apply the where
// clauses the app builds to in-memory rows, the way Postgres would.
function matches(row: any, where: any): boolean {
  return Object.entries(where).every(([field, condition]: [string, any]) => {
    if (field === "OR") return condition.some((branch: any) => matches(row, branch));
    if (condition && typeof condition === "object" && "not" in condition) {
      return row[field] !== null && row[field] !== condition.not;
    }
    return row[field] === condition;
  });
}

const authorize = (authOptions.providers[0] as any).options.authorize;
const jwt = authOptions.callbacks!.jwt as (params: any) => Promise<any>;
const toSession = authOptions.callbacks!.session as (params: any) => Promise<any>;

const demo = { id: 1, username: "demo", password: bcrypt.hashSync("demo123", 4), email: null, firstName: "Demo", lastName: "User", imageUrl: null, bio: null, sandbox: null };
const swim = { id: 2, username: "swim", sandbox: null };

const seedPosts = [
  { id: 1, title: "Demo post one", artistId: 1, sandbox: null },
  { id: 2, title: "Demo post two", artistId: 1, sandbox: null },
  { id: 3, title: "Swim's set", artistId: 2, sandbox: null },
];

// Signs in as the seed demo account the way "Try Demo" does, and returns the
// visitor's session plus the rows the sign-in wrote.
async function tryDemo(cloneId: number) {
  reset();
  returns("artist.findUnique", demo);
  returns(
    "blogPost.findMany",
    seedPosts.filter((post) => post.artistId === demo.id).map(({ title }) => ({ title }))
  );
  returns("artist.create", { id: cloneId, username: "copy", email: null, sandbox: "from-create", createdAt: new Date() });
  const user = await authorize({ username: "demo", password: "demo123" });

  // Rebuild the rows a database would now hold from what the sign-in wrote.
  const create = calls.find((call) => call.method === "create")!;
  const { blogPosts, ...cloneData } = create.args.data;
  const clone = { ...cloneData, id: cloneId };
  const copies = blogPosts.create.map((post: any, i: number) => ({
    ...post,
    id: cloneId * 100 + i,
    artistId: cloneId,
  }));

  const token = await jwt({ token: {}, user: { ...user, sandbox: clone.sandbox } });
  const session = await toSession({ session: { user: {}, expires: "2099-01-01" }, token });
  return { session, clone, copies };
}

beforeEach(reset);

describe("what each visitor sees", () => {
  test("after a demo sign-in, the feed has the visitor's copies and no duplicate titles", async () => {
    const a = await tryDemo(50);
    const rows = [...seedPosts, ...a.copies];

    const feed = rows.filter((row) => matches(row, visiblePosts(viewerOf(a.session))));
    const titles = feed.map((post) => post.title);

    assert.equal(new Set(titles).size, titles.length);
    assert.deepEqual(titles.sort(), ["Demo post one", "Demo post two", "Swim's set"]);
    assert.ok(feed.filter((post) => post.title.startsWith("Demo")).every((post) => post.artistId === 50));
  });

  test("the artists list swaps the seed demo artist for the visitor's copy", async () => {
    const a = await tryDemo(50);
    const artists = [demo, swim, a.clone];

    const seen = artists.filter((row) => matches(row, visibleArtists(viewerOf(a.session))));

    assert.deepEqual(seen.map((artist) => artist.id).sort(), [2, 50]);
  });

  test("visitor A's posts are invisible to visitor B and to anyone signed out", async () => {
    const a = await tryDemo(50);
    const b = await tryDemo(60);
    const aNewPost = { id: 999, title: "Something A wrote", artistId: 50, sandbox: a.clone.sandbox };
    const rows = [...seedPosts, ...a.copies, ...b.copies, aNewPost];

    const forB = rows.filter((row) => matches(row, visiblePosts(viewerOf(b.session))));
    const forAnyone = rows.filter((row) => matches(row, visiblePosts(viewerOf(null))));

    assert.notEqual(a.clone.sandbox, b.clone.sandbox);
    assert.ok(!forB.some((post) => post.sandbox === a.clone.sandbox));
    assert.deepEqual(forAnyone, seedPosts);
  });

  test("a signed-out visitor sees only seed artists", () => {
    const visitorCopy = { id: 50, username: "demo-abc123", sandbox: "s1" };
    const seen = [demo, swim, visitorCopy].filter((row) => matches(row, visibleArtists(viewerOf(null))));

    assert.deepEqual(seen, [demo, swim]);
  });
});
