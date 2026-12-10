import { calls, reset, returns } from "./helpers/fake-prisma";
import { beforeEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import { GET as listArtists } from "../app/api/artists/route";
import { GET as listPosts } from "../app/api/blog/route";
import { GET as getPost } from "../app/api/blog/[id]/route";
import { GET as listEvents } from "../app/api/events/route";

const request = new Request("http://localhost/api");
const withId = (id: string) => ({ params: Promise.resolve({ id }) });

beforeEach(reset);

describe("public read routes", () => {
  test("GET /api/artists returns the artists, oldest first", async () => {
    const rows = [{ id: 1, username: "nightowl" }];
    returns("artist.findMany", rows);

    const res = await listArtists();

    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), rows);
    assert.deepEqual(calls[0].args.orderBy, { createdAt: "asc" });
  });

  test("GET /api/artists does not ask the database for password hashes", async () => {
    returns("artist.findMany", []);
    await listArtists();

    const { select } = calls[0].args;
    assert.ok(select, "the query must list its fields, or every column comes back");
    assert.ok(!("password" in select));
  });

  test("GET /api/blog returns posts newest first, with only the author's public fields", async () => {
    const rows = [{ id: 2, title: "Second" }, { id: 1, title: "First" }];
    returns("blogPost.findMany", rows);

    const res = await listPosts();

    assert.deepEqual(await res.json(), rows);
    assert.deepEqual(calls[0].args, {
      include: { artist: { select: { username: true, imageUrl: true } } },
      orderBy: { createdAt: "desc" },
    });
  });

  test("GET /api/events returns events newest first, with only the artist's username", async () => {
    returns("event.findMany", []);
    await listEvents();

    assert.deepEqual(calls[0].args, {
      include: { artist: { select: { username: true } } },
      orderBy: { createdAt: "desc" },
    });
  });

  test("GET /api/blog/:id looks the post up by numeric id", async () => {
    const post = { id: 12, title: "Warehouse set" };
    returns("blogPost.findUnique", post);

    const res = await getPost(request, withId("12"));

    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), post);
    assert.deepEqual(calls[0].args.where, { id: 12 });
  });

  test("GET /api/blog/:id answers 404 when the post does not exist", async () => {
    returns("blogPost.findUnique", null);

    const res = await getPost(request, withId("999"));

    assert.equal(res.status, 404);
    assert.deepEqual(await res.json(), { error: "Not found" });
  });
});
