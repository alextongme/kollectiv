"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { btnSecondary } from "@/lib/ui";

interface Post {
  id: number;
  title: string;
  subtitle: string;
  createdAt: string;
}

export default function AccountPostsPage() {
  const { data: session } = useSession();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (session) {
      fetch("/api/blog")
        .then((r) => r.json())
        .then((data) => {
          const artistId = (session.user as any).artistId;
          setPosts(data.filter((p: any) => p.artistId === artistId));
          setLoading(false);
        });
    }
  }, [session]);

  async function deletePost(id: number) {
    if (!confirm("Delete this post?")) return;
    const res = await fetch(`/api/blog/${id}`, { method: "DELETE" }).catch(() => null);
    // The row leaves the list only once the server has deleted it.
    if (!res?.ok) {
      setError("Not deleted. Please try again.");
      return;
    }
    setError("");
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <p role="status" className="text-muted">Loading posts…</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {error && (
        <p role="alert" className="border-b border-line p-5 text-[13px] leading-snug text-danger sm:px-8">
          {error}
        </p>
      )}
      {posts.map((post) => (
        <div
          key={post.id}
          className="flex flex-col gap-2 border-b border-line p-5 sm:p-8"
        >
          <p className="font-wide text-[11px] font-bold uppercase tracking-wider text-faint">
            {new Date(post.createdAt).toLocaleDateString()}
          </p>
          <h3 className="font-heading text-lg font-bold text-paper">{post.title}</h3>
          <p className="text-sm text-muted">{post.subtitle}</p>
          <div className="mt-3 flex gap-3">
            <Link
              href={`/account/posts/${post.id}/edit`}
              className={`${btnSecondary} px-5 py-2.5`}
            >
              Edit
            </Link>
            <button
              onClick={() => deletePost(post.id)}
              className="font-wide rounded-sm px-3 py-2.5 text-[12px] font-extrabold uppercase tracking-wider text-danger underline-offset-4 transition-colors hocus:underline"
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      {posts.length === 0 && (
        <div className="flex h-full items-center justify-center p-8">
          <p className="text-muted">
            No posts yet.{" "}
            <Link href="/account/posts/new" className="text-paper underline underline-offset-4">
              Create one
            </Link>
          </p>
        </div>
      )}
    </div>
  );
}
