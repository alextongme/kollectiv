"use client";

import { useId, useState } from "react";

// Sign-ups are switched off on this portfolio demo. Every Join answers with
// that, so no visitor leaves thinking they are on a list.
export function DemoSignup({
  type,
  placeholder,
  label,
  className = "",
}: {
  type: "email" | "tel";
  placeholder: string;
  label: string;
  className?: string;
}) {
  const [notice, setNotice] = useState(false);
  const id = useId();

  return (
    <div className={className}>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          setNotice(true);
        }}
        className="flex"
      >
        <label htmlFor={id} className="sr-only">{label}</label>
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          className="min-w-0 flex-1 rounded-l-sm border border-r-0 border-line bg-ink px-4 py-3 text-sm text-paper placeholder:text-faint transition-[border-color,box-shadow]"
        />
        <button
          type="submit"
          className="font-wide shrink-0 rounded-r-sm bg-accent px-6 py-3 text-[12px] font-extrabold uppercase tracking-wider text-ink transition-colors hocus:bg-accent-hover"
        >
          Join
        </button>
      </form>
      {notice && (
        <p role="status" className="mt-2 text-[13px] leading-snug text-muted">
          This is a portfolio demo, so sign-ups are off.
        </p>
      )}
    </div>
  );
}
