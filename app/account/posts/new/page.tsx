"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { btnPrimary, field, label } from "@/lib/ui";

export default function NewPostPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    const form = Object.fromEntries(new FormData(e.currentTarget));

    const res = await fetch("/api/blog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!res.ok) {
      setError(await errorFrom(res));
      setSaving(false);
      return;
    }

    router.push("/account/posts");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-5 sm:p-8">
      <Input name="title" text="Title" />
      <Input name="subtitle" text="Subtitle" />
      <div>
        <label htmlFor="post-content" className={label}>Content</label>
        <textarea id="post-content" name="content" rows={8} required className={`${field} resize-y`} />
      </div>
      <Input name="imageUrl" text="Image URL (optional)" />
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
        {saving ? "Publishing…" : "Publish"}
      </button>
    </form>
  );
}

// The reason the server gave for refusing a save, in words to show the visitor.
async function errorFrom(res: Response) {
  const body = await res.json().catch(() => null);
  return body?.error ? `Not saved: ${body.error}.` : "Not saved. Please try again.";
}

function Input({ name, text }: { name: string; text: string }) {
  return (
    <div>
      <label htmlFor={`post-${name}`} className={label}>{text}</label>
      <input id={`post-${name}`} name={name} required={name !== "imageUrl"} className={field} />
    </div>
  );
}
