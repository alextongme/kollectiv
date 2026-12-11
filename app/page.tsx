import Link from "next/link";
import Image from "next/image";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { viewerOf, visiblePosts } from "@/lib/sandbox";
import { PostCard, formatPostDate } from "@/components/post-card";
import { SectionTitle } from "@/components/page-header";

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const viewer = viewerOf(await getServerSession(authOptions));
  const posts = await prisma.blogPost.findMany({
    where: visiblePosts(viewer),
    include: { artist: { select: { username: true } } },
    orderBy: { createdAt: "desc" },
  });

  const [hero, ...rest] = posts;

  return (
    <div>
      {/* Latest post, full width */}
      {hero && (
        <Link href={`/blog/${hero.id}`} className="group relative block">
          <div className="relative flex min-h-[70vh] w-full items-end overflow-hidden sm:min-h-[78vh]">
            {hero.imageUrl && (
              <Image
                src={hero.imageUrl}
                alt=""
                fill
                className="object-cover"
                sizes="100vw"
                priority
              />
            )}
            {/* Keeps the title readable over any photo */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />

            <div className="relative w-full">
              <div className="mx-auto max-w-[1400px] px-5 pb-12 pt-16 sm:px-8 md:pb-20">
                <p className="font-wide text-[12px] font-bold uppercase tracking-wider text-paper/70">
                  <span className="text-accent">Latest</span>
                  {hero.artist && <> · {hero.artist.username}</>}
                  {" · "}
                  <time dateTime={new Date(hero.createdAt).toISOString()}>{formatPostDate(hero.createdAt)}</time>
                </p>
                <h1 className="mt-4 max-w-4xl font-heading text-4xl font-extrabold leading-[1.05] text-paper decoration-accent decoration-4 underline-offset-8 group-hocus:underline sm:text-6xl md:text-7xl">
                  {hero.title}
                </h1>
                {hero.subtitle && (
                  <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-paper/80 sm:text-lg">
                    {hero.subtitle}
                  </p>
                )}
                <p className="font-wide mt-7 inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wider text-paper">
                  Read article
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path d="M5 12h14m-7-7l7 7-7 7"/></svg>
                </p>
              </div>
            </div>
          </div>
        </Link>
      )}

      {/* Everything else */}
      {rest.length > 0 && (
        <section aria-labelledby="recent" className="mx-auto max-w-[1400px] px-5 pt-10 pb-16 sm:px-8 sm:pt-12 sm:pb-24">
          <SectionTitle id="recent">Recent</SectionTitle>
          <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      )}

      {posts.length === 0 && (
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="font-wide text-lg font-bold uppercase text-faint">
            No posts yet. Check back soon.
          </p>
        </div>
      )}
    </div>
  );
}
