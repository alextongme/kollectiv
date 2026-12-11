import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { parseBlocks } from "../lib/post-blocks";

describe("post body", () => {
  test("plain text stays one block, exactly as written", () => {
    const text = "First paragraph.\n\nSecond, with a\nline break.";
    assert.deepEqual(parseBlocks(text), [{ kind: "text", text }]);
  });

  test("a YouTube link on its own line becomes a player", () => {
    assert.deepEqual(parseBlocks("Watch this.\n\nhttps://www.youtube.com/watch?v=dQw4w9WgXcQ\n\nThen this."), [
      { kind: "text", text: "Watch this." },
      { kind: "youtube", id: "dQw4w9WgXcQ", start: 0 },
      { kind: "text", text: "Then this." },
    ]);
  });

  test("reads every common YouTube link shape and its start time", () => {
    const id = (url: string) => parseBlocks(url)[0];
    assert.deepEqual(id("https://youtu.be/dQw4w9WgXcQ?t=90"), { kind: "youtube", id: "dQw4w9WgXcQ", start: 90 });
    assert.deepEqual(id("https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=1m30s"), { kind: "youtube", id: "dQw4w9WgXcQ", start: 90 });
    assert.deepEqual(id("https://youtube.com/watch?feature=share&v=dQw4w9WgXcQ"), { kind: "youtube", id: "dQw4w9WgXcQ", start: 0 });
    assert.deepEqual(id("https://www.youtube.com/live/dQw4w9WgXcQ"), { kind: "youtube", id: "dQw4w9WgXcQ", start: 0 });
  });

  test("a link inside a sentence stays text", () => {
    const text = "My set is up at https://youtu.be/dQw4w9WgXcQ so go watch.";
    assert.deepEqual(parseBlocks(text), [{ kind: "text", text }]);
  });

  test("a photo link on its own line becomes the photo", () => {
    assert.deepEqual(parseBlocks("/images/scenes/berghain.jpg"), [{ kind: "image", src: "/images/scenes/berghain.jpg" }]);
    assert.deepEqual(parseBlocks("https://example.com/a/b.webp?w=800"), [
      { kind: "image", src: "https://example.com/a/b.webp?w=800" },
    ]);
  });

  test("a page link or an http photo is not a photo", () => {
    assert.equal(parseBlocks("https://example.com/page")[0].kind, "text");
    assert.equal(parseBlocks("http://example.com/a.jpg")[0].kind, "text");
    assert.equal(parseBlocks("javascript:alert(1)//.jpg")[0].kind, "text");
  });

  test("no content, no blocks", () => {
    assert.deepEqual(parseBlocks(null), []);
    assert.deepEqual(parseBlocks("  \n\n  "), []);
  });
});
