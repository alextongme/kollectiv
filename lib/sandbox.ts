import { randomBytes, randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";
import { DEMO_FULL } from "./sign-in-limit";

// The public demo is shared, so nobody signs into a seed account. Each sign-in
// gets a private copy of that artist (a "sandbox"): the copy and its posts are
// seen only by the visitor who made them, and are deleted after a day. Seed
// rows have sandbox = NULL and are never written to.

export const SANDBOX_HOURS = 24;

/** The most sandboxes that may exist at once. Each is one artist and a handful of posts. */
export const MAX_SANDBOXES = 500;

/** When a sandbox made at `createdAt` may be deleted, in milliseconds since the epoch. */
export function sandboxExpiry(createdAt: Date) {
  return createdAt.getTime() + SANDBOX_HOURS * 60 * 60 * 1000;
}

/** Who is looking: their sandbox, and the seed artist their copy replaces. */
export type Viewer = { artistId: number; sandbox: string; originId: number | null } | null;

/** The viewer for a session, or null for anyone without a sandboxed sign-in. */
export function viewerOf(session: any): Viewer {
  const user = session?.user;
  if (!user?.artistId || !user?.sandbox) return null;
  return { artistId: user.artistId, sandbox: user.sandbox, originId: user.originId ?? null };
}

/** Posts the viewer may see: the seed posts, plus their own copies in place of the originals. */
export function visiblePosts(viewer: Viewer) {
  if (!viewer) return { sandbox: null };
  const seed = viewer.originId
    ? { sandbox: null, artistId: { not: viewer.originId } }
    : { sandbox: null };
  return { OR: [seed, { sandbox: viewer.sandbox }] };
}

/** Artists the viewer may see: the seed artists, with their own copy in place of the original. */
export function visibleArtists(viewer: Viewer) {
  if (!viewer) return { sandbox: null };
  const seed = viewer.originId
    ? { sandbox: null, id: { not: viewer.originId } }
    : { sandbox: null };
  return { OR: [seed, { sandbox: viewer.sandbox }] };
}

/**
 * Copies a seed artist and their posts into a new sandbox, after clearing
 * expired ones. Throws DEMO_FULL instead when MAX_SANDBOXES are still in use.
 */
export async function cloneSeedArtist(seed: {
  id: number;
  username: string;
  firstName: string | null;
  lastName: string | null;
  imageUrl: string | null;
  bio: string | null;
}) {
  const cutoff = new Date(Date.now() - SANDBOX_HOURS * 60 * 60 * 1000);
  // Deleting an artist cascades to their posts.
  await prisma.artist.deleteMany({ where: { sandbox: { not: null }, createdAt: { lt: cutoff } } });

  // Every sandbox left is under a day old.
  const live = await prisma.artist.count({ where: { sandbox: { not: null } } });
  if ((live ?? 0) >= MAX_SANDBOXES) throw new Error(DEMO_FULL);

  const posts =
    (await prisma.blogPost.findMany({
      where: { artistId: seed.id, sandbox: null },
      select: { title: true, subtitle: true, content: true, imageUrl: true, createdAt: true },
    })) ?? [];

  const sandbox = randomUUID();
  return prisma.artist.create({
    data: {
      username: `${seed.username}-${randomBytes(3).toString("hex")}`,
      // Never shown or stored anywhere else: the copy is reachable only through this session.
      password: await bcrypt.hash(randomBytes(24).toString("base64url"), 10),
      firstName: seed.firstName,
      lastName: seed.lastName,
      imageUrl: seed.imageUrl,
      bio: seed.bio,
      sandbox,
      blogPosts: { create: posts.map((post) => ({ ...post, sandbox })) },
    },
  });
}
