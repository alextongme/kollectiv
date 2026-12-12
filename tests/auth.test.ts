import { calls, reset, returns } from "./helpers/fake-prisma";
import { beforeEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import bcrypt from "bcryptjs";
import { authOptions } from "../lib/auth";

// NextAuth keeps the function passed to CredentialsProvider under `options`.
const authorize = (authOptions.providers[0] as any).options.authorize as (
  credentials?: Record<string, string>
) => Promise<{ id: string; name: string; email: string | null } | null>;

const jwt = authOptions.callbacks!.jwt as (params: any) => Promise<any>;
const session = authOptions.callbacks!.session as (params: any) => Promise<any>;

const artist = {
  id: 7,
  username: "nightowl",
  email: "owl@example.com",
  password: bcrypt.hashSync("right-password", 4),
  createdAt: new Date("2026-01-01T00:00:00Z"),
};
const day = 24 * 60 * 60 * 1000;

beforeEach(reset);

describe("login with username and password", () => {
  test("rejects a missing username or password without a database lookup", async () => {
    assert.equal(await authorize(undefined), null);
    assert.equal(await authorize({ username: "nightowl", password: "" }), null);
    assert.equal(await authorize({ username: "", password: "right-password" }), null);
    assert.equal(calls.length, 0);
  });

  test("rejects a username that does not exist", async () => {
    returns("artist.findUnique", null);
    assert.equal(await authorize({ username: "nobody", password: "right-password" }), null);
  });

  test("rejects a wrong password", async () => {
    returns("artist.findUnique", artist);
    assert.equal(await authorize({ username: "nightowl", password: "wrong-password" }), null);
  });

  test("accepts the right password and looks the artist up by username", async () => {
    returns("artist.findUnique", { ...artist, sandbox: "s1" });
    const user = await authorize({ username: "nightowl", password: "right-password" });

    assert.deepEqual(user, {
      id: "7",
      name: "nightowl",
      email: "owl@example.com",
      sandbox: "s1",
      originId: null,
      expiresAt: artist.createdAt.getTime() + day,
    });
    assert.deepEqual(calls[0].args, { where: { username: "nightowl" } });
  });

  test("signing in to a seed account yields a private copy, never the seed row", async () => {
    returns("artist.findUnique", { ...artist, sandbox: null, firstName: "Night", lastName: null, imageUrl: null, bio: "Owl" });
    returns("blogPost.findMany", [{ title: "Set list", subtitle: null, content: "x", imageUrl: null, createdAt: new Date(0) }]);
    const made = new Date();
    returns("artist.create", { id: 50, username: "nightowl-abc123", email: null, sandbox: "s9", createdAt: made });

    const user = await authorize({ username: "nightowl", password: "right-password" });

    assert.deepEqual(user, {
      id: "50",
      name: "nightowl-abc123",
      email: null,
      sandbox: "s9",
      originId: 7,
      expiresAt: made.getTime() + day,
    });
    const create = calls.find((call) => call.method === "create")!;
    assert.match(create.args.data.username, /^nightowl-[0-9a-f]{6}$/);
    assert.ok(create.args.data.sandbox);
    assert.notEqual(create.args.data.password, artist.password);
    assert.deepEqual(
      create.args.data.blogPosts.create.map((post: any) => [post.title, post.sandbox]),
      [["Set list", create.args.data.sandbox]]
    );
    // Nothing writes to the seed row.
    assert.ok(!calls.some((call) => call.method === "update"));
  });

  test("clears sandboxes older than a day before making a new one", async () => {
    returns("artist.findUnique", { ...artist, sandbox: null });
    returns("blogPost.findMany", []);
    returns("artist.create", { id: 50, username: "nightowl-abc123", email: null, sandbox: "s9", createdAt: new Date() });

    await authorize({ username: "nightowl", password: "right-password" });

    const cleanup = calls.find((call) => call.method === "deleteMany")!;
    assert.equal(cleanup.model, "artist");
    assert.deepEqual(cleanup.args.where.sandbox, { not: null });
    const age = Date.now() - cleanup.args.where.createdAt.lt.getTime();
    assert.ok(Math.abs(age - 24 * 60 * 60 * 1000) < 5000);
  });

  test("never returns the password hash", async () => {
    returns("artist.findUnique", { ...artist, sandbox: "s1" });
    const user = await authorize({ username: "nightowl", password: "right-password" });

    assert.ok(user);
    assert.ok(!JSON.stringify(user).includes(artist.password));
  });
});

describe("session token", () => {
  test("stores the artist id as a number, the username, the sandbox and its expiry at sign-in", async () => {
    const expiresAt = Date.now() + day;
    const token = await jwt({ token: {}, user: { id: "7", name: "nightowl", sandbox: "s1", originId: 3, expiresAt } });

    assert.equal(token.artistId, 7);
    assert.equal(token.username, "nightowl");
    assert.equal(token.sandbox, "s1");
    assert.equal(token.originId, 3);
    assert.equal(token.expiresAt, expiresAt);
  });

  test("is left unchanged on later requests while the sandbox lives", async () => {
    const existing = { artistId: 7, username: "nightowl", sub: "7", expiresAt: Date.now() + 60_000 };
    const token = await jwt({ token: { ...existing }, user: undefined });

    assert.deepEqual(token, existing);
  });

  test("ends once the sandbox is a day old, however often the visitor came back", async () => {
    const expired = { artistId: 7, username: "nightowl", sub: "7", expiresAt: Date.now() - 1 };
    await assert.rejects(jwt({ token: expired, user: undefined }));
  });

  test("ends a token issued before sign-ins carried an expiry", async () => {
    const old = { artistId: 7, username: "nightowl", sub: "7" };
    await assert.rejects(jwt({ token: old, user: undefined }));
  });

  test("passes the artist id and username through to the session", async () => {
    const result = await session({
      session: { user: { name: "nightowl" }, expires: "2099-01-01" },
      token: { artistId: 7, username: "nightowl", sandbox: "s1", originId: 3 },
    });

    assert.equal(result.user.artistId, 7);
    assert.equal(result.user.username, "nightowl");
    assert.equal(result.user.sandbox, "s1");
    assert.equal(result.user.originId, 3);
  });
});
