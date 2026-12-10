"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { btnPrimary, field, label } from "@/lib/ui";

interface Profile {
  firstName: string;
  lastName: string;
  bio: string;
  email: string;
  imageUrl: string;
  username: string;
  createdAt: string;
}

export default function ProfilePage() {
  const { data: session } = useSession();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (session) {
      fetch("/api/account")
        .then((r) => r.json())
        .then(setProfile);
    }
  }, [session]);

  async function handleSave() {
    if (!profile) return;
    setSaving(true);
    const res = await fetch("/api/account", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    });
    setSaving(false);
    if (!res.ok) {
      const body = await res.json().catch(() => null);
      setError(body?.error ? `Not saved: ${body.error}.` : "Not saved. Please try again.");
      return;
    }
    setError("");
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  if (!profile) {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <p role="status" className="text-muted">Loading profile…</p>
      </div>
    );
  }

  function update(field: keyof Profile, value: string) {
    setProfile((p) => (p ? { ...p, [field]: value } : p));
  }

  return (
    <div className="flex flex-col gap-5 p-5 sm:p-8">
      <div>
        <p className={label}>Username</p>
        <p className="font-wide text-lg font-black uppercase text-paper">{profile.username}</p>
      </div>

      <Field label="First Name" value={profile.firstName || ""} onChange={(v) => update("firstName", v)} />
      <Field label="Last Name" value={profile.lastName || ""} onChange={(v) => update("lastName", v)} />
      <Field label="Email" value={profile.email || ""} onChange={(v) => update("email", v)} />

      <div>
        <label htmlFor="profile-bio" className={label}>Bio</label>
        <textarea
          id="profile-bio"
          value={profile.bio || ""}
          onChange={(e) => update("bio", e.target.value)}
          rows={4}
          className={`${field} max-w-lg resize-y`}
        />
      </div>

      <Field label="Image URL" value={profile.imageUrl || ""} onChange={(v) => update("imageUrl", v)} />

      {error && (
        <p role="alert" className="text-[13px] leading-snug text-danger">
          {error}
        </p>
      )}
      <p className="text-[13px] text-faint">
        Member since {new Date(profile.createdAt).toLocaleDateString()}
      </p>

      <button
        onClick={handleSave}
        disabled={saving}
        className={`${btnPrimary} self-start`}
      >
        {saving ? "Saving…" : saved ? "Saved" : "Update"}
      </button>
    </div>
  );
}

function Field({ label: text, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const id = `profile-${text.toLowerCase().replace(/\W+/g, "-")}`;
  return (
    <div>
      <label htmlFor={id} className={label}>{text}</label>
      <input id={id} value={value} onChange={(e) => onChange(e.target.value)} className={`${field} max-w-md`} />
    </div>
  );
}
