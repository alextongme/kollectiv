import { calls, reset, returns } from "./helpers/fake-prisma";
import { before, beforeEach, describe, mock, test } from "node:test";
import assert from "node:assert/strict";

// Replace NextAuth's session lookup, which only works inside a running Next.js
// request, with one the tests control. The routes are loaded after the mock.
let currentSession: { user: { artistId: number; sandbox?: string } } | null = null;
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
const raw = (method: string, body: string) => new Request("http://localhost/api", { method, body });
const withId = (id: string) => ({ params: Promise.resolve({ id }) });
const goodPost = { title: "T", subtitle: "S", content: "C", imageUrl: "/a.jpg" };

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

describe("with a session from before sandboxes (no sandbox in the token)", () => {
  beforeEach(() => {
    currentSession = { user: { artistId: 7 } };
  });

  const writes: Record<string, () => Promise<Response>> = {
    "POST /api/blog": () => blog.POST(json("POST", { title: "x" })),
    "PUT /api/blog/:id": () => blogPost.PUT(json("PUT", { title: "x" }), withId("1")),
    "DELETE /api/blog/:id": () => blogPost.DELETE(json("DELETE", {}), withId("1")),
    "PUT /api/account": () => account.PUT(json("PUT", { bio: "x" })),
  };

  for (const [route, attempt] of Object.entries(writes)) {
    test(`${route} answers 401, so nothing is written among the seed rows`, async () => {
      const res = await attempt();

      assert.equal(res.status, 401);
      assert.equal(calls.length, 0);
    });
  }
});

describe("signed in as artist 7 in sandbox s1", () => {
  beforeEach(() => {
    currentSession = { user: { artistId: 7, sandbox: "s1" } };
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
      sandbox: "s1",
    });
  });

  test("PUT /api/blog/:id changes only the content fields of the artist's own post", async () => {
    returns("blogPost.findUnique", { artistId: 7, sandbox: "s1" });
    returns("blogPost.update", { id: 5 });

    const res = await blogPost.PUT(
      json("PUT", { title: "New", content: "Body", artistId: 99, id: 1 }),
      withId("5")
    );

    assert.equal(res.status, 200);
    const update = calls.find((call) => call.method === "update")!;
    assert.deepEqual(update.args.where, { id: 5 });
    assert.deepEqual(Object.keys(update.args.data).sort(), [
      "content",
      "imageUrl",
      "subtitle",
      "title",
    ]);
  });

  test("DELETE /api/blog/:id deletes the artist's own post", async () => {
    returns("blogPost.findUnique", { artistId: 7, sandbox: "s1" });

    const res = await blogPost.DELETE(json("DELETE", {}), withId("5"));

    assert.deepEqual(await res.json(), { ok: true });
    assert.deepEqual(calls.at(-1), {
      model: "blogPost",
      method: "delete",
      args: { where: { id: 5 } },
    });
  });

  const onAPost: Record<string, () => Promise<Response>> = {
    "PUT /api/blog/:id": () => blogPost.PUT(json("PUT", { title: "Defaced" }), withId("5")),
    "DELETE /api/blog/:id": () => blogPost.DELETE(json("DELETE", {}), withId("5")),
  };

  for (const [route, attempt] of Object.entries(onAPost)) {
    test(`${route} answers 403 for another artist's post and leaves it alone`, async () => {
      returns("blogPost.findUnique", { artistId: 8, sandbox: "s1" });

      const res = await attempt();

      assert.equal(res.status, 403);
      assert.deepEqual(await res.json(), { error: "Forbidden" });
      assert.deepEqual(calls.map((call) => call.method), ["findUnique"]);
    });

    test(`${route} answers 403 for a seed post and leaves it alone`, async () => {
      returns("blogPost.findUnique", { artistId: 7, sandbox: null });

      const res = await attempt();

      assert.equal(res.status, 403);
      assert.deepEqual(calls.map((call) => call.method), ["findUnique"]);
    });

    test(`${route} answers 404 for a post that does not exist`, async () => {
      const res = await attempt();

      assert.equal(res.status, 404);
      assert.deepEqual(calls.map((call) => call.method), ["findUnique"]);
    });
  }

  for (const id of ["abc", "0", "-1", "1.5", "99999999999"]) {
    test(`PUT and DELETE /api/blog/${JSON.stringify(id)} answer 404 without asking the database`, async () => {
      const put = await blogPost.PUT(json("PUT", goodPost), withId(id));
      const del = await blogPost.DELETE(json("DELETE", {}), withId(id));

      assert.equal(put.status, 404);
      assert.equal(del.status, 404);
      assert.equal(calls.length, 0);
    });
  }

  const badPosts: Record<string, Request> = {
    "a body that is not JSON": raw("POST", "{not json"),
    "an empty body": raw("POST", ""),
    "a list instead of an object": json("POST", [goodPost]),
    "a body of null": json("POST", null),
    "a title that is a number": json("POST", { ...goodPost, title: 42 }),
    "a title that is an object": json("POST", { ...goodPost, title: { set: "x" } }),
    "no title": json("POST", { content: "C" }),
    "a blank title": json("POST", { ...goodPost, title: "   " }),
    "no content": json("POST", { title: "T" }),
    "a title over 200 characters": json("POST", { ...goodPost, title: "x".repeat(201) }),
    "content over 20,000 characters": json("POST", { ...goodPost, content: "x".repeat(20001) }),
    "an image address that is not a path or a web address": json("POST", {
      ...goodPost,
      imageUrl: "javascript:alert(1)",
    }),
  };

  for (const [what, request] of Object.entries(badPosts)) {
    test(`POST /api/blog answers 400 for ${what} and writes nothing`, async () => {
      const res = await blog.POST(request);

      assert.equal(res.status, 400);
      assert.equal(typeof (await res.json()).error, "string");
      assert.equal(calls.length, 0);
    });
  }

  test("POST /api/blog accepts a post with only a title and content", async () => {
    returns("blogPost.create", { id: 1 });

    const res = await blog.POST(json("POST", { title: "T", content: "C" }));

    assert.equal(res.status, 201);
  });

  test("PUT /api/blog/:id answers 400 for a bad body and leaves the post alone", async () => {
    returns("blogPost.findUnique", { artistId: 7, sandbox: "s1" });

    const blank = await blogPost.PUT(json("PUT", { ...goodPost, title: "" }), withId("5"));
    const notJson = await blogPost.PUT(raw("PUT", "{not json"), withId("5"));

    assert.equal(blank.status, 400);
    assert.equal(notJson.status, 400);
    assert.ok(!calls.some((call) => call.method === "update"));
  });

  const badProfiles: Record<string, Request> = {
    "a body that is not JSON": raw("PUT", "{not json"),
    "a list instead of an object": json("PUT", []),
    "a bio that is a number": json("PUT", { bio: 42 }),
    "a bio over 2,000 characters": json("PUT", { bio: "x".repeat(2001) }),
    "an email with no @": json("PUT", { email: "not-an-email" }),
    "an image address that is not a path or a web address": json("PUT", { imageUrl: "nope" }),
  };

  for (const [what, request] of Object.entries(badProfiles)) {
    test(`PUT /api/account answers 400 for ${what} and writes nothing`, async () => {
      const res = await account.PUT(request);

      assert.equal(res.status, 400);
      assert.equal(typeof (await res.json()).error, "string");
      assert.equal(calls.length, 0);
    });
  }

  test("PUT /api/account stores an emptied email as no email", async () => {
    returns("artist.update", { id: 7 });

    const res = await account.PUT(json("PUT", { email: "  " }));

    assert.equal(res.status, 200);
    assert.equal(calls[0].args.data.email, null);
  });

  test("PUT /api/account answers 409 when the email belongs to someone else", async () => {
    returns("artist.update", Object.assign(new Error("Unique constraint failed"), { code: "P2002" }));

    const res = await account.PUT(json("PUT", { email: "taken@example.com" }));

    assert.equal(res.status, 409);
    assert.deepEqual(await res.json(), { error: "That email is already in use" });
  });

  test("GET /api/account reads the signed-in artist without the password hash", async () => {
    returns("artist.findUnique", { id: 7, username: "nightowl" });

    const res = await account.GET();

    assert.deepEqual(await res.json(), { id: 7, username: "nightowl" });
    assert.deepEqual(calls[0].args.where, { id: 7 });
    assert.ok(!("password" in calls[0].args.select));
  });

  test("PUT /api/account asks the database for the profile without the password hash", async () => {
    returns("artist.update", { id: 7 });

    await account.PUT(json("PUT", { bio: "New bio" }));

    assert.ok(calls[0].args.select, "the update must name the columns it returns");
    assert.ok(!("password" in calls[0].args.select));
  });

  test("PUT /api/account updates only the signed-in artist's profile fields", async () => {
    returns("artist.update", { id: 7 });

    await account.PUT(
      json("PUT", { bio: "New bio", id: 99, username: "someone-else", password: "changed" })
    );

    assert.deepEqual(calls[0].args.where, { id: 7, sandbox: "s1" });
    assert.deepEqual(Object.keys(calls[0].args.data).sort(), [
      "bio",
      "email",
      "firstName",
      "imageUrl",
      "lastName",
    ]);
  });
});
