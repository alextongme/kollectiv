"use client";

import { useState } from "react";
import { PageHeader } from "@/components/page-header";

type Tab = "soundcloud" | "youtube";

// Newest first. Guest and style as titled on SoundCloud.
const episodes = [
  { no: "011", guest: "SØLIDEK", style: "Hardgroove", url: "https://soundcloud.com/suimamusic/the-kollective-011" },
  { no: "010", guest: "Callum Brown", style: "Hard House", url: "https://soundcloud.com/suimamusic/the-kollective-010" },
  { no: "009", guest: "INNSANE", style: "Hypertechno", url: "https://soundcloud.com/suimamusic/the-kollective-009" },
  { no: "008", guest: "SUIMA", style: "Eurodance / Hard House", url: "https://soundcloud.com/suimamusic/kollective-008" },
  { no: "007", guest: "AR$ALAAN", style: "Eurotrance", url: "https://soundcloud.com/suimamusic/the-kollective-007" },
  { no: "006", guest: "SUIMA", style: "Eurodance", url: "https://soundcloud.com/suimamusic/vol-006-suima" },
  { no: "005", guest: "WILLY XO", style: "Garage House", url: "https://soundcloud.com/suimamusic/kollective-vol-005" },
  { no: "003", guest: "Hayden", style: "Hard House", url: "https://soundcloud.com/suimamusic/the-kollective-003" },
  { no: "002", guest: "CØB", style: "Eurodance", url: "https://soundcloud.com/suimamusic/the-kollective-002" },
  { no: "001", guest: "SUIMA", style: "Eurodance", url: "https://soundcloud.com/suimamusic/kollective-001" },
];

type Episode = (typeof episodes)[number];

const playerSrc = (ep: Episode, autoPlay: boolean) =>
  `https://w.soundcloud.com/player/?url=${encodeURIComponent(ep.url)}&color=%2344D62C&auto_play=${autoPlay}&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false`;

const tabs: { id: Tab; label: string }[] = [
  { id: "soundcloud", label: "SoundCloud" },
  { id: "youtube", label: "YouTube" },
];

export default function RadioPage() {
  const [tab, setTab] = useState<Tab>("soundcloud");
  // One player for every episode: a pick loads it there. The page opens on the
  // newest without playing; after that a pick starts playing straight away.
  const [current, setCurrent] = useState(episodes[0]);
  const [autoPlay, setAutoPlay] = useState(false);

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
              onClick={() => setTab(t.id)}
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
              {episodes.map((ep) => {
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
          <div className="overflow-hidden rounded-sm border border-line bg-raised">
            <iframe
              width="100%"
              height="500"
              src="https://www.youtube.com/embed/videoseries?list=PLXRV0y9Yp4E1FHgH_QdGdC7xIxIdNZv4G"
              title="THE KOLLECTIVE on YouTube"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="block"
            />
          </div>
        )}
      </div>
    </div>
  );
}
