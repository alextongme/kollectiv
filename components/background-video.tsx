"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

// The live set behind every page: an official YouTube upload, muted, looping,
// darkened under the page so text stays readable. It is the uploader's own
// embed rather than a copy of the footage, so nothing copyrighted is hosted
// here. Skipped for anyone who asks for less motion or less data, and it
// fades in only once YouTube reports it playing, so no black box or spinner
// ever shows. Mounted once in the root layout, so it keeps playing as you move
// between pages.
export function BackgroundVideo({ id, start = 0, poster }: { id: string; start?: number; poster?: string }) {
  const [wanted, setWanted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (calm || saveData) return;
    // After the page itself has loaded, so the video never slows it down.
    const go = () => setWanted(true);
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => window.removeEventListener("load", go);
  }, []);

  // YouTube's player posts its state to the page once asked to; 1 is playing.
  useEffect(() => {
    if (!wanted) return;
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow || typeof e.data !== "string") return;
      try {
        if (JSON.parse(e.data)?.info?.playerState === 1) setPlaying(true);
      } catch {}
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [wanted]);

  const listen = () =>
    frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: 1 }), "*");

  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    loop: "1",
    playlist: id, // loop only works with a playlist of the one video
    controls: "0",
    disablekb: "1",
    playsinline: "1",
    rel: "0",
    iv_load_policy: "3",
    enablejsapi: "1",
    start: String(start),
  });

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* A still of a real night, for anyone who gets no video and while it loads */}
      {poster && <Image src={poster} alt="" fill priority sizes="100vw" className="object-cover" />}
      {wanted && (
        <iframe
          ref={frame}
          src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
          title="Background video"
          tabIndex={-1}
          allow="autoplay; encrypted-media"
          onLoad={listen}
          // Covers the window like object-fit: cover, then a little more so
          // YouTube's title bar and logo fall outside the frame.
          className={`absolute left-1/2 top-1/2 h-[max(100vh,56.25vw)] w-[max(100vw,177.78vh)] -translate-x-1/2 -translate-y-1/2 scale-[1.35] border-0 grayscale transition-opacity duration-[2000ms] ${playing ? "opacity-100" : "opacity-0"}`}
        />
      )}
      <div className="absolute inset-0 bg-ink/80" />
    </div>
  );
}
