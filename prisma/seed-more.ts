// Adds the crew, posts and events in prisma/seed-more-data.ts on top of what
// is already in the database. Unlike prisma/seed.ts it never deletes or
// changes a row, so it is safe on the live database and safe to re-run:
// artists are upserted by username (an existing artist is left as it is), and
// a post or event whose title already exists is skipped.
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { randomBytes } from "node:crypto";
import { artists, events, posts } from "./seed-more-data";

const prisma = new PrismaClient();

async function main() {
  const ids = new Map<string, number>();
  for (const artist of artists) {
    // Not demo logins: each password is random, never stored or printed, and
    // known to no one.
    const password = await bcrypt.hash(randomBytes(24).toString("base64url"), 10);
    const row = await prisma.artist.upsert({
      where: { username: artist.username },
      update: {},
      create: { ...artist, password, createdAt: artist.createdAt ? new Date(artist.createdAt) : undefined },
      select: { id: true },
    });
    ids.set(artist.username, row.id);
  }

  let postsAdded = 0;
  for (const { author, createdAt, ...post } of posts) {
    const exists = await prisma.blogPost.findFirst({ where: { title: post.title }, select: { id: true } });
    if (exists) continue;
    await prisma.blogPost.create({
      data: { ...post, artistId: ids.get(author)!, createdAt: new Date(createdAt) },
    });
    postsAdded++;
  }

  let eventsAdded = 0;
  for (const { artist, date, ...event } of events) {
    const exists = await prisma.event.findFirst({ where: { title: event.title }, select: { id: true } });
    if (exists) continue;
    await prisma.event.create({
      data: { ...event, artistId: ids.get(artist)!, date: new Date(date) },
    });
    eventsAdded++;
  }

  console.log(
    `Artists: ${artists.length} in place. Posts added: ${postsAdded} of ${posts.length}. Events added: ${eventsAdded} of ${events.length}.`
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
