"use client";

import { useState } from "react";

// Sign-ups are switched off on this portfolio demo. Every Join answers with
// that, so no visitor leaves thinking they are on a list.
export function DemoSignup({
  type,
  placeholder,
  label,
  formClassName,
  inputClassName,
  buttonClassName,
}: {
  type: "email" | "tel";
  placeholder: string;
  label: string;
  formClassName: string;
  inputClassName: string;
  buttonClassName: string;
}) {
  const [notice, setNotice] = useState(false);

  return (
    <div>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          setNotice(true);
        }}
        className={formClassName}
      >
        <input type={type} placeholder={placeholder} aria-label={label} className={inputClassName} />
        <button type="submit" className={buttonClassName}>
          Join
        </button>
      </form>
      {notice && (
        <p role="status" className="mt-2 text-[13px] leading-snug text-[var(--color-text-muted)]">
          This is a portfolio demo, so sign-ups are off.
        </p>
      )}
    </div>
  );
}
