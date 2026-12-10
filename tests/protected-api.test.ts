import { calls, reset, returns } from "./helpers/fake-prisma";
import { before, beforeEach, describe, mock, test } from "node:test";
import assert from "node:assert/strict";

// Replace NextAuth's session lookup, which only works inside a running Next.js
// request, with one the tests control. The routes are loaded after the mock.
let currentSession: { user: { artistId: number } } | null = null;
mock.module("next-auth", {
  namedExports: { getServerSession: async () => currentSession },
});

let blog: typeof import("../app/api/blog/route");
let blogPost: typeof import("../app/api/blog/[id]/route");
let account: typeof import("../app/api/account/route");

before(async () => {
  blog = await import("../app/api/blog/route");
  blogPost = await import("../app/api/blog/[id]/route");
  account = await import("../app/api/account/route");
});

const json = (method: string, body: unknown) =>
  new Request("http://localhost/api", { method, body: JSON.stringify(body) });
const withId = (id: string) => ({ params: Promise.resolve({ id }) });

beforeEach(() => {
  reset();
  currentSession = null;
});

describe("without a session", () => {
  const attempts: Record<string, () => Promise<Response>> = {
    "POST /api/blog": () => blog.POST(json("POST", { title: "x" })),
    "PUT /api/blog/:id": () => blogPost.PUT(json("PUT", { title: "x" }), withId("1")),
    "DELETE /api/blog/:id": () => blogPost.DELETE(json("DELETE", {}), withId("1")),
    "GET /api/account": () => account.GET(),
    "PUT /api/account": () => account.PUT(json("PUT", { bio: "x" })),
  };

  for (const [route, attempt] of Object.entries(attempts)) {
    test(`${route} answers 401 and does not touch the database`, async () => {
      const res = await attempt();

      assert.equal(res.status, 401);
      assert.deepEqual(await res.json(), { error: "Unauthorized" });
      assert.equal(calls.length, 0);
    });
  }
});

describe("signed in as artist 7", () => {
  beforeEach(() => {
    currentSession = { user: { artistId: 7 } };
  });

  test("POST /api/blog sets the author from the session, not from the request body", async () => {
    returns("blogPost.create", { id: 1 });

    const res = await blog.POST(
      json("POST", { title: "T", subtitle: "S", content: "C", imageUrl: "/a.jpg", artistId: 99 })
    );

    assert.equal(res.status, 201);
    assert.deepEqual(calls[0].args.data, {
      title: "T",
      subtitle: "S",
      content: "C",
      imageUrl: "/a.jpg",
      artistId: 7,
    });
  });

  test("PUT /api/blog/:id changes only the post's content fields", async () => {
    returns("blogPost.update", { id: 5 });

    const res = await blogPost.PUT(json("PUT", { title: "New", artistId: 99, id: 1 }), withId("5"));

    assert.equal(res.status, 200);
    assert.deepEqual(calls[0].args.where, { id: 5 });
    assert.deepEqual(Object.keys(calls[0].args.data).sort(), [
      "content",
      "imageUrl",
      "subtitle",
      "title",
    ]);
  });

  test("DELETE /api/blog/:id deletes the post with that id", async () => {
    const res = await blogPost.DELETE(json("DELETE", {}), withId("5"));

    assert.deepEqual(await res.json(), { ok: true });
    assert.deepEqual(calls[0], {
      model: "blogPost",
      method: "delete",
      args: { where: { id: 5 } },
    });
  });

  test("GET /api/account reads the signed-in artist without the password hash", async () => {
    returns("artist.findUnique", { id: 7, username: "nightowl" });

    const res = await account.GET();

    assert.deepEqual(await res.json(), { id: 7, username: "nightowl" });
    assert.deepEqual(calls[0].args.where, { id: 7 });
    assert.ok(!("password" in calls[0].args.select));
  });

  test("PUT /api/account updates only the signed-in artist's profile fields", async () => {
    returns("artist.update", { id: 7 });

    await account.PUT(
      json("PUT", { bio: "New bio", id: 99, username: "someone-else", password: "changed" })
    );

    assert.deepEqual(calls[0].args.where, { id: 7 });
    assert.deepEqual(Object.keys(calls[0].args.data).sort(), [
      "bio",
      "email",
      "firstName",
      "imageUrl",
      "lastName",
    ]);
  });
});
