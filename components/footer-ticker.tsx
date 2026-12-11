"use client";

import { usePathname } from "next/navigation";
import { toneOf } from "@/lib/sections";

const words = ["THE KOLLECTIVE", "NYC music & culture", "Est. 2016"];

// One run of the tape, long enough to cover the widest screen on its own.
const run = Array.from({ length: 6 }, () => words).flat();

// Ticker tape along the top of the footer, printed in the ink of the section
// you are on. Two identical runs slide left by one run's width and repeat, so
// the loop has no seam. Decoration only: hidden from screen readers, paused on
// hover, and still for visitors who ask for less motion (globals.css).
export function FooterTicker() {
  const tone = toneOf(usePathname());
  return (
    <div aria-hidden="true" className={`${tone} overflow-hidden bg-tone text-ink`}>
      <div className="font-wide flex w-max animate-ticker py-2 text-[11px] font-extrabold uppercase tracking-wider hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <span key={copy} className="flex shrink-0 items-center">
            {run.map((word, i) => (
              <span key={i} className="flex items-center">
                <span className="px-5">{word}</span>
                <span>✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
