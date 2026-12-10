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
};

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
    returns("artist.findUnique", artist);
    const user = await authorize({ username: "nightowl", password: "right-password" });

    assert.deepEqual(user, { id: "7", name: "nightowl", email: "owl@example.com" });
    assert.deepEqual(calls[0].args, { where: { username: "nightowl" } });
  });

  test("never returns the password hash", async () => {
    returns("artist.findUnique", artist);
    const user = await authorize({ username: "nightowl", password: "right-password" });

    assert.ok(user);
    assert.ok(!JSON.stringify(user).includes(artist.password));
  });
});

describe("session token", () => {
  test("stores the artist id as a number and the username at sign-in", async () => {
    const token = await jwt({ token: {}, user: { id: "7", name: "nightowl" } });

    assert.equal(token.artistId, 7);
    assert.equal(token.username, "nightowl");
  });

  test("is left unchanged on later requests", async () => {
    const existing = { artistId: 7, username: "nightowl", sub: "7" };
    const token = await jwt({ token: { ...existing }, user: undefined });

    assert.deepEqual(token, existing);
  });

  test("passes the artist id and username through to the session", async () => {
    const result = await session({
      session: { user: { name: "nightowl" }, expires: "2099-01-01" },
      token: { artistId: 7, username: "nightowl" },
    });

    assert.equal(result.user.artistId, 7);
    assert.equal(result.user.username, "nightowl");
  });
});
