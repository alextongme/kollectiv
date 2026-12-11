import Link from "next/link";
import Image from "next/image";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { viewerOf, visiblePosts } from "@/lib/sandbox";
import { orderEvents, formatEventDate } from "@/lib/events";
import { sets } from "@/lib/sets";
import { btnPrimary, btnSecondary } from "@/lib/ui";
import { PostCard, formatPostDate } from "@/components/post-card";
import { SectionTitle } from "@/components/page-header";
import { Shelf, shelfItem } from "@/components/shelf";
import { YouTubeEmbed } from "@/components/youtube-embed";

export const dynamic = "force-dynamic";

const tag = "rounded-sm border border-line px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted";

export default async function HomePage() {
  const viewer = viewerOf(await getServerSession(authOptions));
  const now = new Date();
  const [posts, events] = await Promise.all([
    prisma.blogPost.findMany({
      where: visiblePosts(viewer),
      include: { artist: { select: { username: true } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.event.findMany({ where: { date: { gte: now } } }),
  ]);
  const upcoming = orderEvents(events, now).slice(0, 8);
  const [latest, ...rest] = posts;

  return (
    <div>
      {/* The wordmark over the live set playing behind every page */}
      <section className="relative flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center px-5 py-20 text-center sm:px-8">
        <p className="font-wide text-[12px] font-bold uppercase tracking-[0.2em] text-paper/70">
          New York City · Est. 2016
        </p>
        <h1 className="font-wide riso-offset mt-5 text-[clamp(2.25rem,10.5vw,10rem)] font-black uppercase leading-[0.88] text-paper">
          The<br />Kollective
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-paper/80 sm:text-2xl">
          New York club culture, from the floor up.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link href="/events" className={btnPrimary}>Upcoming events</Link>
          <a href="#watch" className={btnSecondary}>Watch sets</a>
        </div>
        <p className="absolute inset-x-5 bottom-6 text-[12px] text-paper/50">
          In the background: a laser show in Bad Westernkotten, Germany, 2024. Video:{" "}
          <a
            href="https://commons.wikimedia.org/wiki/File:Laserbeam_laser_show_in_Bad_Westernkotten_20240817_212704.webm"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-paper/30 underline-offset-2 transition-colors hocus:text-paper"
          >
            Nakonana
          </a>
          ,{" "}
          <a
            href="https://creativecommons.org/licenses/by-sa/4.0"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-paper/30 underline-offset-2 transition-colors hocus:text-paper"
          >
            CC BY-SA 4.0
          </a>
          , trimmed
        </p>
      </section>

      <div>
        {upcoming.length > 0 && (
          <div className="tone-yellow">
            <Shelf id="upcoming" title="Upcoming" href="/events" linkLabel="All events">
              {upcoming.map((event) => (
                <li key={event.id} className={shelfItem}>
                  <Link href="/events" className="group block">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-line bg-raised">
                      {event.imageUrl && (
                        <Image
                          src={event.imageUrl}
                          alt=""
                          fill
                          className="object-cover transition-transform duration-500 group-hocus:scale-105"
                          sizes="(max-width: 640px) 82vw, (max-width: 1024px) 44vw, 23vw"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                      <p className="font-wide absolute inset-x-4 bottom-4 text-2xl font-black uppercase leading-[0.95] text-paper [overflow-wrap:anywhere]">
                        {event.title?.replace(/^THE KOLLECTIVE (presents:|x|w\/)\s*/i, "")}
                      </p>
                    </div>
                    <p className="font-wide mt-3 text-[11px] font-bold uppercase tracking-wider text-riso-yellow">
                      {event.date && formatEventDate(event.date)}
                    </p>
                    {event.venue && <p className="mt-1 text-[14px] text-muted">{event.venue}</p>}
                  </Link>
                </li>
              ))}
            </Shelf>
          </div>
        )}

        <div id="watch" className="scroll-mt-16">
          <Shelf id="watch-title" title="Watch">
            {sets.map((set) => (
              <li key={set.id} className={shelfItem}>
                <YouTubeEmbed id={set.id} />
                <p className="mt-3 font-heading text-lg font-bold leading-snug text-paper">{set.artist}</p>
                <p className="text-[14px] text-muted">
                  {set.where} · {set.year}
                </p>
                <p className="mt-2 flex flex-wrap gap-1.5">
                  {set.tags.map((t) => (
                    <span key={t} className={tag}>{t}</span>
                  ))}
                </p>
              </li>
            ))}
          </Shelf>
        </div>

        {latest && (
          <section aria-labelledby="latest" className="mx-auto max-w-[1400px] px-5 pt-10 sm:px-8 sm:pt-14">
            <SectionTitle id="latest">Latest</SectionTitle>
            <Link href={`/blog/${latest.id}`} className="group grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-10">
              <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-line bg-raised">
                {latest.imageUrl && (
                  <Image
                    src={latest.imageUrl}
                    alt=""
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />
                )}
              </div>
              <div className="pb-2">
                <p className="font-wide text-[11px] font-bold uppercase tracking-wider text-faint">
                  {latest.artist && <span className="text-riso-aqua">{latest.artist.username}</span>}
                  {latest.artist && <span aria-hidden="true"> · </span>}
                  <time dateTime={new Date(latest.createdAt).toISOString()}>{formatPostDate(latest.createdAt)}</time>
                </p>
                <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] text-paper decoration-accent decoration-4 underline-offset-8 group-hocus:underline sm:text-5xl">
                  {latest.title}
                </h2>
                {latest.subtitle && <p className="mt-4 text-lg leading-relaxed text-muted">{latest.subtitle}</p>}
                <p className="font-wide mt-6 inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wider text-paper">
                  Read article
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path d="M5 12h14m-7-7l7 7-7 7"/></svg>
                </p>
              </div>
            </Link>
          </section>
        )}

        {rest.length > 0 && (
          <section aria-labelledby="recent" className="mx-auto max-w-[1400px] px-5 pt-16 pb-16 sm:px-8 sm:pt-20 sm:pb-24">
            <SectionTitle id="recent">Recent</SectionTitle>
            <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        )}

        {posts.length === 0 && (
          <div className="flex min-h-[40vh] items-center justify-center">
            <p className="font-wide text-lg font-bold uppercase text-faint">No posts yet. Check back soon.</p>
          </div>
        )}
      </div>
    </div>
  );
}
