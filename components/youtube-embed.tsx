"use client";

import { useState } from "react";
import Image from "next/image";

// A YouTube video in a post: its thumbnail until it is played, then the
// player in its place, so a post with five videos loads five pictures rather
// than five players. Same pattern as the Radio page's YouTube tab.
export function YouTubeEmbed({ id, start = 0 }: { id: string; start?: number }) {
  const [playing, setPlaying] = useState(false);
  const from = start ? `&start=${start}` : "";

  return (
    <div className="relative aspect-video overflow-hidden rounded-sm border border-line bg-raised">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${from}`}
          title="YouTube video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button onClick={() => setPlaying(true)} aria-label="Play video" className="group absolute inset-0 block">
          {/* hqdefault exists for every video; the larger sizes don't always. */}
          <Image
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <span className="absolute inset-0 bg-ink/20 transition-colors group-hocus:bg-transparent" />
          <span className="absolute bottom-4 left-4 flex h-14 w-14 items-center justify-center rounded-sm bg-accent text-ink transition-transform group-hocus:scale-110">
            <svg className="ml-0.5 h-7 w-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
          </span>
        </button>
      )}
    </div>
  );
}
