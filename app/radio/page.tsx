"use client";

import { useState } from "react";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";

type Tab = "soundcloud" | "youtube";

// Newest first. Guest and style as titled on SoundCloud and YouTube; `yt` is
// the YouTube video id. 004 is on YouTube only, so it has no SoundCloud url.
type Episode = { no: string; guest: string; style: string; yt: string; url?: string };

const episodes: Episode[] = [
  { no: "011", guest: "SØLIDEK", style: "Hardgroove", url: "https://soundcloud.com/suimamusic/the-kollective-011", yt: "nHRXwxJinIk" },
  { no: "010", guest: "Callum Brown", style: "Hard House", url: "https://soundcloud.com/suimamusic/the-kollective-010", yt: "ottdmVW-4Nw" },
  { no: "009", guest: "INNSANE", style: "Hypertechno", url: "https://soundcloud.com/suimamusic/the-kollective-009", yt: "kjVCgwPLFQA" },
  { no: "008", guest: "SUIMA", style: "Eurodance / Hard House", url: "https://soundcloud.com/suimamusic/kollective-008", yt: "lpjgch3i1Rk" },
  { no: "007", guest: "AR$ALAAN", style: "Eurotrance", url: "https://soundcloud.com/suimamusic/the-kollective-007", yt: "xQqjdfiplhM" },
  { no: "006", guest: "SUIMA", style: "Eurodance", url: "https://soundcloud.com/suimamusic/vol-006-suima", yt: "ztz65KtHClM" },
  { no: "005", guest: "WILLY XO", style: "Garage House", url: "https://soundcloud.com/suimamusic/kollective-vol-005", yt: "OWqb6rGd4iE" },
  { no: "004", guest: "SUIMA", style: "Schranz", yt: "BK3Cy7MURB0" },
  { no: "003", guest: "Hayden", style: "Hard House", url: "https://soundcloud.com/suimamusic/the-kollective-003", yt: "-KnmEFyVaJM" },
  { no: "002", guest: "CØB", style: "Eurodance", url: "https://soundcloud.com/suimamusic/the-kollective-002", yt: "ZQUw-9pjM1M" },
  { no: "001", guest: "SUIMA", style: "Eurodance", url: "https://soundcloud.com/suimamusic/kollective-001", yt: "i8r2Cz7n7_Q" },
];

type SoundCloudEpisode = Episode & { url: string };
const onSoundCloud = episodes.filter((ep): ep is SoundCloudEpisode => Boolean(ep.url));

const playerSrc = (ep: SoundCloudEpisode, autoPlay: boolean) =>
  `https://w.soundcloud.com/player/?url=${encodeURIComponent(ep.url)}&color=%2344D62C&auto_play=${autoPlay}&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false`;

const tabs: { id: Tab; label: string }[] = [
  { id: "soundcloud", label: "SoundCloud" },
  { id: "youtube", label: "YouTube" },
];

export default function RadioPage() {
  const [tab, setTab] = useState<Tab>("soundcloud");
  // One player for every episode: a pick loads it there. The page opens on the
  // newest without playing; after that a pick starts playing straight away.
  const [current, setCurrent] = useState(onSoundCloud[0]);
  const [autoPlay, setAutoPlay] = useState(false);
  // On YouTube, the video picked from the grid. Only one plays at a time.
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  return (
    <div className="tone-green min-h-[85vh]">
      <PageHeader
        label="Live from NYC"
        title="Radio"
        intro="A radio show exploring the sounds, culture, and creative energy of New York City. Curated mixes, artist spotlights, and unreleased tracks."
        aside={`${episodes.length} episodes`}
      />

      <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20">
        <div className="mb-8 flex w-fit rounded-sm border border-line p-1" role="group" aria-label="Where to listen">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setTab(t.id);
                setPlayingVideo(null);
              }}
              aria-pressed={tab === t.id}
              className={`font-wide rounded-[2px] px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider transition-colors ${
                tab === t.id ? "bg-tone text-ink" : "text-muted hocus:text-paper"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "soundcloud" ? (
          <div>
            <div className="overflow-hidden rounded-sm border border-line bg-raised">
              <iframe
                key={current.url}
                title={`THE KOLLECTIVE ${current.no}: ${current.guest}`}
                width="100%"
                height="166"
                scrolling="no"
                frameBorder="no"
                allow="autoplay; encrypted-media"
                src={playerSrc(current, autoPlay)}
                className="block"
              />
            </div>

            <ol aria-label="Episodes" className="mt-10 border-t border-line">
              {onSoundCloud.map((ep) => {
                const onDeck = ep.url === current.url;
                return (
                  <li key={ep.url} className="border-b border-line">
                    <button
                      onClick={() => {
                        setCurrent(ep);
                        setAutoPlay(true);
                      }}
                      aria-pressed={onDeck}
                      className="group flex w-full items-center gap-5 py-4 text-left sm:gap-10 sm:py-5"
                    >
                      <span className={`font-wide w-9 shrink-0 text-[13px] font-extrabold tabular-nums sm:w-12 sm:text-[15px] ${onDeck ? "text-tone" : "text-faint"}`}>
                        {ep.no}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="font-wide block text-lg font-black uppercase leading-tight text-paper decoration-tone decoration-2 underline-offset-4 [overflow-wrap:anywhere] group-hocus:underline sm:text-2xl">
                          {ep.guest}
                        </span>
                        <span className="mt-1 block text-[14px] text-muted">{ep.style}</span>
                      </span>
                      <span className={`font-wide shrink-0 text-[11px] font-bold uppercase tracking-wider ${onDeck ? "text-tone" : "text-faint"}`}>
                        {onDeck ? "On deck" : "Play"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        ) : (
          <ul aria-label="Episodes" className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {episodes.map((ep) => (
              <li key={ep.yt}>
                <VideoCard ep={ep} playing={playingVideo === ep.yt} onPlay={() => setPlayingVideo(ep.yt)} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

// One mix on YouTube: its thumbnail until it is picked, then the player in its
// place, so the tab loads eleven pictures instead of eleven YouTube players.
function VideoCard({ ep, playing, onPlay }: { ep: Episode; playing: boolean; onPlay: () => void }) {
  const title = `THE KOLLECTIVE ${ep.no}: ${ep.guest}`;
  return (
    <>
      <div className="relative aspect-video overflow-hidden rounded-sm border border-line bg-raised">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${ep.yt}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button onClick={onPlay} aria-label={`Play ${title}`} className="group absolute inset-0 block">
            <Image
              src={`https://i.ytimg.com/vi/${ep.yt}/maxresdefault.jpg`}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <span className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-sm bg-tone text-ink transition-transform group-hocus:scale-110">
              <svg className="ml-0.5 h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
            </span>
          </button>
        )}
      </div>
      <p className="font-wide mt-4 flex gap-3 text-[11px] font-bold uppercase tracking-wider">
        <span className="text-tone">{ep.no}</span>
        <span className="text-muted">{ep.style}</span>
      </p>
      <p className="font-wide mt-1.5 text-lg font-black uppercase leading-tight text-paper [overflow-wrap:anywhere]">
        {ep.guest}
      </p>
    </>
  );
}
