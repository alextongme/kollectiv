import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { viewerOf, visibleArtists } from "@/lib/sandbox";
import { isPast, orderEvents } from "@/lib/events";
import { EventMeta } from "@/components/event-meta";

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
        select: { id: true, title: true, subtitle: true, imageUrl: true },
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
  const name = [artist.firstName, artist.lastName].filter(Boolean).join(" ") || artist.username;

  return (
    <div className="min-h-[85vh]">
      {/* Header */}
      <div className="border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-[1400px] px-5 pt-10 pb-16 sm:px-8 sm:pt-16 sm:pb-20">
          <Link
            href="/artists"
            className="inline-flex min-h-10 items-center gap-2 font-[var(--font-heading)] text-[13px] font-bold uppercase tracking-wide text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M19 12H5m7-7l-7 7 7 7"/></svg>
            All Artists
          </Link>

          <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end">
            <div className="relative aspect-square w-40 shrink-0 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] sm:w-56">
              {artist.imageUrl ? (
                <Image
                  src={artist.imageUrl}
                  alt={name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 160px, 224px"
                  priority
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <span className="font-[var(--font-heading)] text-6xl font-bold text-[var(--color-text-faint)]">
                    {artist.username[0]?.toUpperCase()}
                  </span>
                </div>
              )}
            </div>

            <div className="min-w-0">
              <span className="inline-block rounded-full bg-[var(--color-accent)] px-3 py-1 font-[var(--font-heading)] text-[12px] font-bold uppercase tracking-wide text-[var(--color-surface)]">
                The Crew
              </span>
              <h1 className="mt-5 font-[var(--font-heading)] text-4xl font-bold leading-[1.1] text-white [overflow-wrap:anywhere] sm:text-6xl lg:text-7xl">
                {name}
              </h1>
              <p className="mt-3 font-[var(--font-heading)] text-[13px] font-bold uppercase tracking-wide text-[var(--color-text-faint)]">
                @{artist.username}
              </p>
              {artist.bio && (
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[var(--color-text-muted)]">
                  {artist.bio}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
        {/* Posts */}
        {posts.length > 0 && (
          <section>
            <div className="mb-10 flex items-center justify-between">
              <h2 className="font-[var(--font-heading)] text-xl font-bold uppercase tracking-wide text-white">
                Posts
              </h2>
              <div className="ml-6 h-px flex-1 bg-[var(--color-border)]" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.id}`}
                  className="group overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] transition-all hover:border-[var(--color-accent)]/30"
                >
                  {post.imageUrl && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={post.imageUrl}
                        alt={post.title || "Blog post"}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                  )}
                  <div className="p-5 sm:p-6">
                    <h3 className="font-[var(--font-heading)] text-lg font-bold leading-tight text-white transition-colors group-hover:text-[var(--color-accent)]">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-text-muted)]">
                      {post.subtitle}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Events */}
        {events.length > 0 && (
          <section className={posts.length > 0 ? "mt-16 sm:mt-24" : undefined}>
            <div className="mb-10 flex items-center justify-between">
              <h2 className="font-[var(--font-heading)] text-xl font-bold uppercase tracking-wide text-white">
                Events
              </h2>
              <div className="ml-6 h-px flex-1 bg-[var(--color-border)]" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-raised)]"
                >
                  {event.imageUrl && (
                    <div className="relative aspect-[16/9] w-full overflow-hidden">
                      <Image
                        src={event.imageUrl}
                        alt={event.title || "Event"}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, 50vw"
                      />
                    </div>
                  )}
                  <div className="p-6 sm:p-8">
                    <EventMeta date={event.date} venue={event.venue} past={isPast(event, now)} />
                    <h3 className="font-[var(--font-heading)] text-xl font-bold leading-tight text-white sm:text-2xl">
                      {event.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-text-muted)]">
                      {event.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {posts.length === 0 && events.length === 0 && (
          <p className="font-[var(--font-heading)] text-lg font-bold uppercase tracking-wide text-[var(--color-text-faint)]">
            Nothing here yet.
          </p>
        )}
      </div>
    </div>
  );
}
