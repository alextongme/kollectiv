"use client";

import Link from "next/link";
import { btnPrimary, btnSecondary } from "@/lib/ui";

// Shown in place of a page that threw, most often because its database query
// failed. The navigation and footer stay, so the visitor is never stranded.
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="tone-orange min-h-[85vh]">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
        <p className="font-wide text-[12px] font-bold uppercase tracking-wider text-tone">Error</p>
        <h1 className="font-wide riso-offset mt-4 text-5xl font-black uppercase leading-[0.95] text-paper sm:text-7xl">
          Something broke.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-[1.75] text-muted sm:text-xl">
          This page could not load. Try again, or head back to the home page.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <button type="button" onClick={reset} className={btnPrimary}>
            Try again
          </button>
          <Link href="/" className={btnSecondary}>
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
