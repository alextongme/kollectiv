// The demo's per-visitor sandbox, checked against a real PostgreSQL database
// instead of the fake client the unit tests use. It runs against DATABASE_URL
// after `prisma db push` and `npm run db:seed`, and writes sandbox rows the
// way demo visitors do, so point it at a throwaway database: CI gives it a
// Postgres service container (.github/workflows/ci.yml).

import { after, describe, test } from "node:test";
import assert from "node:assert/strict";
import { prisma } from "../../lib/prisma";
import { authOptions } from "../../lib/auth";
import { SANDBOX_HOURS, viewerOf, visibleArtists, visiblePosts } from "../../lib/sandbox";
import { resetAttempts } from "../../lib/sign-in-limit";

const authorize = (authOptions.providers[0] as any).options.authorize;
const jwt = authOptions.callbacks!.jwt as (params: any) => Promise<any>;
const toSession = authOptions.callbacks!.session as (params: any) => Promise<any>;

const skip = process.env.DATABASE_URL ? false : "needs DATABASE_URL, a seeded throwaway PostgreSQL database";
const made: string[] = [];

// "Try demo": sign in to the seed demo account, then turn the result into a
// session the way NextAuth does.
async function tryDemo() {
  // Every sign-in here comes from one address; the per-address limit has its own tests.
  resetAttempts();
  const user = await authorize({ username: "mikedemo", password: "demo123" });
  assert.ok(user, "the seeded demo account signs in");
  const token = await jwt({ token: {}, user });
  const session = await toSession({ session: { user: {}, expires: "2099-01-01" }, token });
  const viewer = viewerOf(session)!;
  made.push(viewer.sandbox);
  return { user, viewer };
}

after(async () => {
  if (skip) return;
  await prisma.artist.deleteMany({ where: { sandbox: { in: made } } });
  await prisma.$disconnect();
});

describe("demo sandboxes in PostgreSQL", { skip }, () => {
  test("a sign-in copies the demo artist and their posts, and leaves the seed rows alone", async () => {
    const seed = await prisma.artist.findUniqueOrThrow({ where: { username: "mikedemo" } });
    const seedPosts = await prisma.blogPost.count({ where: { artistId: seed.id, sandbox: null } });

    const { user, viewer } = await tryDemo();
    const copy = await prisma.artist.findUniqueOrThrow({
      where: { id: viewer.artistId },
      include: { blogPosts: true },
    });

    assert.equal(viewer.originId, seed.id);
    assert.equal(copy.sandbox, viewer.sandbox);
    assert.equal(copy.blogPosts.length, seedPosts);
    assert.ok(seedPosts > 0);
    assert.ok(copy.blogPosts.every((post) => post.sandbox === viewer.sandbox));
    // The sign-in ends when the sandbox can be deleted.
    assert.equal(user.expiresAt, copy.createdAt.getTime() + SANDBOX_HOURS * 60 * 60 * 1000);

    const seedNow = await prisma.artist.findUniqueOrThrow({ where: { id: seed.id } });
    assert.deepEqual(seedNow, seed);
    assert.equal(await prisma.blogPost.count({ where: { artistId: seed.id, sandbox: null } }), seedPosts);
  });

  test("each visitor sees their own copy in place of the seed, and no one else's", async () => {
    const a = await tryDemo();
    const b = await tryDemo();
    await prisma.blogPost.create({
      data: { title: "Only visitor A wrote this", artistId: a.viewer.artistId, sandbox: a.viewer.sandbox },
    });

    const feedA = await prisma.blogPost.findMany({ where: visiblePosts(a.viewer) });
    const feedB = await prisma.blogPost.findMany({ where: visiblePosts(b.viewer) });
    const feedAnyone = await prisma.blogPost.findMany({ where: visiblePosts(null) });

    assert.ok(feedA.some((post) => post.title === "Only visitor A wrote this"));
    assert.ok(!feedB.some((post) => post.sandbox === a.viewer.sandbox));
    assert.ok(feedAnyone.every((post) => post.sandbox === null));
    // The copies replace the seed posts, so no title shows twice.
    const titles = feedB.map((post) => post.title);
    assert.equal(new Set(titles).size, titles.length);
    assert.ok(!feedB.some((post) => post.artistId === b.viewer.originId));

    const artistsA = await prisma.artist.findMany({ where: visibleArtists(a.viewer), select: { id: true } });
    const ids = artistsA.map((artist) => artist.id);
    assert.ok(ids.includes(a.viewer.artistId));
    assert.ok(!ids.includes(a.viewer.originId!));
    assert.ok(!ids.includes(b.viewer.artistId));
  });

  test("deleting a sandboxed artist deletes their posts", async () => {
    const { viewer } = await tryDemo();
    assert.ok((await prisma.blogPost.count({ where: { sandbox: viewer.sandbox } })) > 0);

    await prisma.artist.delete({ where: { id: viewer.artistId } });

    assert.equal(await prisma.blogPost.count({ where: { sandbox: viewer.sandbox } }), 0);
  });

  test("the next sign-in clears sandboxes older than a day and keeps newer ones", async () => {
    const old = await tryDemo();
    const young = await tryDemo();
    await prisma.artist.update({
      where: { id: old.viewer.artistId },
      data: { createdAt: new Date(Date.now() - (SANDBOX_HOURS * 60 + 1) * 60 * 1000) },
    });

    await tryDemo();

    assert.equal(await prisma.artist.findUnique({ where: { id: old.viewer.artistId } }), null);
    assert.equal(await prisma.blogPost.count({ where: { sandbox: old.viewer.sandbox } }), 0);
    assert.ok(await prisma.artist.findUnique({ where: { id: young.viewer.artistId } }));
  });
});
