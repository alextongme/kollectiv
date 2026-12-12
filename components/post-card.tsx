import Image from "next/image";
import Link from "next/link";
import { canOptimize } from "@/lib/image-hosts";

type Post = {
  id: number;
  title: string | null;
  subtitle: string | null;
  imageUrl: string | null;
  createdAt?: Date | string;
  artist?: { username: string } | null;
};

export function formatPostDate(date: Date | string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// A post in a grid: photo, then who and when, then the title. Flat, no box.
export function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.id}`} className="group block">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-line bg-raised">
        {post.imageUrl ? (
          <Image
            src={post.imageUrl}
            unoptimized={!canOptimize(post.imageUrl)}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          // No photo: a type-only flyer with the author's name.
          <div className="flex h-full items-end p-5" aria-hidden="true">
            <span className="font-wide text-3xl font-black uppercase leading-none text-line [overflow-wrap:anywhere] sm:text-4xl">
              {post.artist?.username ?? "THE KOLLECTIVE"}
            </span>
          </div>
        )}
      </div>
      {(post.artist || post.createdAt) && (
        <p className="font-wide mt-4 text-[11px] font-bold uppercase tracking-wider text-faint">
          <span className="text-riso-aqua">{post.artist?.username}</span>
          {post.artist && post.createdAt && <span aria-hidden="true"> · </span>}
          {post.createdAt && (
            <time dateTime={new Date(post.createdAt).toISOString()}>{formatPostDate(post.createdAt)}</time>
          )}
        </p>
      )}
      <h3 className="mt-2 font-heading text-xl font-bold leading-snug text-paper decoration-accent decoration-2 underline-offset-4 group-hocus:underline">
        {post.title}
      </h3>
      {post.subtitle && (
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{post.subtitle}</p>
      )}
    </Link>
  );
}
