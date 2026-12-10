"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { btnPrimary, field, label } from "@/lib/ui";

interface Post {
  title: string;
  subtitle: string;
  content: string;
  imageUrl: string;
}

export default function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [post, setPost] = useState<Post | null>(null);
  const [saving, setSaving] = useState(false);
  const [missing, setMissing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/blog/${id}`).then(async (r) => {
      if (r.ok) setPost(await r.json());
      else setMissing(true);
    });
  }, [id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!post) return;
    setSaving(true);

    const res = await fetch(`/api/blog/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(post),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => null);
      setError(body?.error ? `Not saved: ${body.error}.` : "Not saved. Please try again.");
      setSaving(false);
      return;
    }

    router.push("/account/posts");
  }

  if (!post) {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <p role="status" className="text-muted">{missing ? "Post not found." : "Loading…"}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-5 sm:p-8">
      <Link
        href="/account/posts"
        className="font-wide self-start text-[11px] font-bold uppercase tracking-wider text-muted transition-colors hocus:text-paper"
      >
        &larr; Back to posts
      </Link>

      <Field label="Title" value={post.title || ""} onChange={(v) => setPost({ ...post, title: v })} />
      <Field label="Subtitle" value={post.subtitle || ""} onChange={(v) => setPost({ ...post, subtitle: v })} />

      <div>
        <label htmlFor="edit-content" className={label}>
          Content
        </label>
        <textarea
          id="edit-content"
          value={post.content || ""}
          onChange={(e) => setPost({ ...post, content: e.target.value })}
          rows={8}
          className={`${field} resize-y`}
        />
      </div>

      <Field label="Image URL" value={post.imageUrl || ""} onChange={(v) => setPost({ ...post, imageUrl: v })} />
      {error && (
        <p role="alert" className="text-[13px] leading-snug text-danger">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className={`${btnPrimary} self-start`}
      >
        {saving ? "Saving…" : "Update"}
      </button>
    </form>
  );
}

function Field({ label: text, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const id = `edit-${text.toLowerCase().replace(/\W+/g, "-")}`;
  return (
    <div>
      <label htmlFor={id} className={label}>
        {text}
      </label>
      <input id={id} value={value} onChange={(e) => onChange(e.target.value)} className={field} />
    </div>
  );
}
