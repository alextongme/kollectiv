import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { viewerOf, visibleArtists } from "@/lib/sandbox";
import { realName } from "@/lib/artist";
import { isPast, orderEvents } from "@/lib/events";
import { PostCard } from "@/components/post-card";
import { EventCard } from "@/components/event-card";
import { SectionTitle } from "@/components/page-header";
import { canOptimize } from "@/lib/image-hosts";

export const dynamic = "force-dynamic";

export default async function ArtistPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const viewer = viewerOf(await getServerSession(authOptions));
  const artist = await prisma.artist.findFirst({
    where: { username, ...visibleArtists(viewer) },
    select: {
      username: true,
      firstName: true,
      lastName: true,
      imageUrl: true,
      bio: true,
      blogPosts: {
        select: { id: true, title: true, subtitle: true, imageUrl: true, createdAt: true },
        orderBy: { createdAt: "desc" },
      },
      events: {
        select: { id: true, title: true, description: true, imageUrl: true, date: true, venue: true },
      },
    },
  });

  if (!artist) notFound();

  const now = new Date();
  const posts = artist.blogPosts;
  const events = orderEvents(artist.events, now);
  const name = realName(artist);

  return (
    <div className="min-h-[85vh]">
      <header className="border-b border-line">
        <div className="mx-auto max-w-[1400px] px-5 pt-8 pb-12 sm:px-8 sm:pt-12 sm:pb-16">
          <Link
            href="/artists"
            className="font-wide -ml-1 inline-flex min-h-10 items-center gap-2 px-1 text-[11px] font-bold uppercase tracking-wider text-muted transition-colors hocus:text-paper"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path d="M19 12H5m7-7l-7 7 7 7"/></svg>
            All artists
          </Link>

          <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end">
            <div className="relative aspect-square w-40 shrink-0 overflow-hidden rounded-sm border border-line bg-raised sm:w-56">
              {artist.imageUrl ? (
                <Image
                  src={artist.imageUrl}
                  unoptimized={!canOptimize(artist.imageUrl)}
                  alt={name || artist.username}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 160px, 224px"
                  priority
                />
              ) : (
                <div className="flex h-full items-end p-4" aria-hidden="true">
                  <span className="font-wide text-6xl font-black uppercase leading-none text-line">
                    {artist.username[0]}
                  </span>
                </div>
              )}
            </div>

            <div className="@container min-w-0 flex-1">
              <p className="font-wide text-[12px] font-bold uppercase tracking-wider text-riso-aqua">
                The crew{name && <> · {name}</>}
              </p>
              <h1 className="font-wide riso-offset tone-aqua mt-3 text-[min(4.5rem,10cqw)] font-black uppercase leading-[0.95] text-paper [overflow-wrap:anywhere]">
                {artist.username}
              </h1>
              {artist.bio && (
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{artist.bio}</p>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20">
        {posts.length > 0 && (
          <section aria-labelledby="artist-posts" className="tone-pink">
            <SectionTitle id="artist-posts">Posts</SectionTitle>
            <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        )}

        {events.length > 0 && (
          <section aria-labelledby="artist-events" className={`tone-yellow ${posts.length > 0 ? "mt-16 sm:mt-24" : ""}`}>
            <SectionTitle id="artist-events">Events</SectionTitle>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {events.map((event) => (
                <EventCard key={event.id} event={event} past={isPast(event, now)} />
              ))}
            </div>
          </section>
        )}

        {posts.length === 0 && events.length === 0 && (
          <p className="font-wide text-lg font-bold uppercase text-faint">Nothing here yet.</p>
        )}
      </div>
    </div>
  );
}
