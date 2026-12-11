"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

// The clip behind every page: a short, silent loop of a real night, hosted
// here (credited on the home page) so it starts with the page and shows no
// player buttons. Sources are listed smallest first; the browser plays the
// first one it can decode (AV1, then H.264 for older Safari and iPhones).
// A still of its first frame sits underneath, so nothing changes if a browser
// won't play it (iPhone Low Power Mode, say). Skipped for anyone who asks for
// less motion or less data. Mounted once in the root layout, so it keeps
// playing between pages.
export function BackgroundVideo({
  sources,
  poster,
}: {
  sources: { src: string; type: string }[];
  poster: string;
}) {
  const [motion, setMotion] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!calm && !saveData) setMotion(true);
  }, []);

  // React sets `muted` as a property after the element exists, so set it here
  // too before asking it to play; browsers only autoplay muted video.
  const start = (video: HTMLVideoElement | null) => {
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {});
  };

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <Image src={poster} alt="" fill priority sizes="100vw" className="object-cover" />
      {motion && (
        <video
          ref={start}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"}`}
        >
          {sources.map((source) => (
            <source key={source.src} src={source.src} type={source.type} />
          ))}
        </video>
      )}
      <div className="absolute inset-0 bg-ink/75" />
    </div>
  );
}
