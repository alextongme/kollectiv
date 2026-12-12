import { describe, test } from "node:test";
import assert from "node:assert/strict";
import nextConfig from "../next.config";
import { canOptimize, IMAGE_HOSTS } from "../lib/image-hosts";
import { artists, events, posts } from "../prisma/seed-more-data";

describe("image optimizer hosts", () => {
  test("lists named https hosts only, never a wildcard", () => {
    const patterns = nextConfig.images?.remotePatterns ?? [];
    assert.deepEqual(
      patterns.map((pattern) => (pattern instanceof URL ? pattern.href : `${pattern.protocol}://${pattern.hostname}`)),
      IMAGE_HOSTS.map((host) => `https://${host}`)
    );
    for (const host of IMAGE_HOSTS) assert.ok(!host.includes("*"));
  });

  test("every seed photo can go through the optimizer", () => {
    for (const { imageUrl } of [...artists, ...posts, ...events]) {
      assert.ok(canOptimize(imageUrl), imageUrl);
    }
  });

  test("a photo from any other host is shown as it is, not fetched by the server", () => {
    assert.equal(canOptimize("/images/scenes/tresor.jpg"), true);
    assert.equal(canOptimize("https://images.unsplash.com/photo-1?w=800"), true);
    assert.equal(canOptimize("https://example.com/photo.jpg"), false);
    assert.equal(canOptimize("http://images.unsplash.com/photo-1"), false);
    assert.equal(canOptimize("//example.com/photo.jpg"), false);
    assert.equal(canOptimize("not a url"), false);
  });
});

describe("security headers", () => {
  test("every path gets them", async () => {
    const rules = await nextConfig.headers!();
    assert.equal(rules.length, 1);
    assert.equal(rules[0].source, "/:path*");

    const headers = Object.fromEntries(rules[0].headers.map(({ key, value }) => [key, value]));
    assert.equal(headers["X-Content-Type-Options"], "nosniff");
    assert.equal(headers["Referrer-Policy"], "strict-origin-when-cross-origin");
    assert.ok(headers["Permissions-Policy"]);
  });

  test("alextong.me may frame the app, and no other site", async () => {
    const [{ headers }] = await nextConfig.headers!();
    const csp = headers.find(({ key }) => key === "Content-Security-Policy")!.value;
    const ancestors = csp.split(";").map((part) => part.trim()).find((part) => part.startsWith("frame-ancestors"));

    assert.equal(ancestors, "frame-ancestors 'self' https://alextong.me");
    // X-Frame-Options can only say DENY or SAMEORIGIN, which would block the frame.
    assert.ok(!headers.some(({ key }) => key === "X-Frame-Options"));
  });

  test("does not announce the framework", () => {
    assert.equal(nextConfig.poweredByHeader, false);
  });
});
