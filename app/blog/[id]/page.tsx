import Image from "next/image";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { viewerOf, visiblePosts } from "@/lib/sandbox";
import { parseId } from "@/lib/validate";
import { notFound } from "next/navigation";
import { PostBody } from "@/components/post-body";
import { PhotoCredit } from "@/components/photo-credit";
import { creditFor } from "@/lib/photo-credits";
import { canOptimize } from "@/lib/image-hosts";

export const dynamic = "force-dynamic";

const backLink =
  "font-wide -ml-1 inline-flex min-h-10 items-center gap-2 px-1 text-[11px] font-bold uppercase tracking-wider text-muted transition-colors hocus:text-paper";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = parseId((await params).id);
  if (id === null) notFound();

  const viewer = viewerOf(await getServerSession(authOptions));
  const post = await prisma.blogPost.findFirst({
    where: { id, ...visiblePosts(viewer) },
    include: { artist: { select: { username: true } } },
  });

  if (!post) notFound();
  const heroCredit = creditFor(post.imageUrl);
  // The post published before this one, to read next.
  const next = await prisma.blogPost.findFirst({
    where: { AND: [visiblePosts(viewer), { createdAt: { lt: post.createdAt } }] },
    select: { id: true, title: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <article>
      {post.imageUrl && (
        <div className="relative h-[45vh] w-full overflow-hidden sm:h-[60vh]">
          <Image
            src={post.imageUrl}
            unoptimized={!canOptimize(post.imageUrl)}
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          {/* Fades the photo into the page where the title overlaps it */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
        </div>
      )}

      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className={post.imageUrl ? "relative z-10 -mt-24" : "pt-12 sm:pt-20"}>
          <Link href="/" className={backLink}>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path d="M19 12H5m7-7l-7 7 7 7"/></svg>
            Back
          </Link>

          <p className="font-wide mt-8 text-[11px] font-bold uppercase tracking-wider text-faint">
            {post.artist && (
              <>
                <Link
                  href={`/artists/${encodeURIComponent(post.artist.username)}`}
                  className="text-riso-aqua transition-colors hocus:text-paper"
                >
                  {post.artist.username}
                </Link>
                <span aria-hidden="true"> · </span>
              </>
            )}
            <time dateTime={new Date(post.createdAt).toISOString()}>
              {new Date(post.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </time>
          </p>

          <h1 className="mt-4 font-heading text-4xl font-extrabold leading-[1.08] text-paper sm:text-5xl md:text-6xl">
            {post.title}
          </h1>

          {post.subtitle && (
            <p className="mt-5 text-lg leading-relaxed text-muted sm:text-xl">{post.subtitle}</p>
          )}

          <div className="mt-10 border-t border-line pt-10">
            <PostBody content={post.content} />
          </div>

          {heroCredit && (
            <p className="mt-12 text-[13px] leading-relaxed text-faint">
              Header: {heroCredit.shows}. <PhotoCredit credit={heroCredit} />
            </p>
          )}

          <div className="mt-16 mb-24 flex flex-wrap items-start justify-between gap-x-10 gap-y-4 border-t border-line pt-8">
            <Link href="/" className={backLink}>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path d="M19 12H5m7-7l-7 7 7 7"/></svg>
              All posts
            </Link>
            {next && (
              <Link href={`/blog/${next.id}`} className="group max-w-sm sm:text-right">
                <span className="font-wide flex min-h-10 items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted transition-colors group-hocus:text-paper sm:justify-end">
                  Next post
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path d="M5 12h14m-7-7l7 7-7 7"/></svg>
                </span>
                <span className="font-heading text-lg font-bold leading-snug text-paper decoration-accent decoration-2 underline-offset-4 group-hocus:underline">
                  {next.title}
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
