"use client";

import { useState } from "react";
import { PageHeader } from "@/components/page-header";

type Tab = "soundcloud" | "youtube";

const soundcloudEpisodes = [
  { title: "[THE KOLLECTIVE] 011", url: "https://soundcloud.com/suimamusic/the-kollective-011" },
  { title: "[THE KOLLECTIVE] 010", url: "https://soundcloud.com/suimamusic/the-kollective-010" },
  { title: "[THE KOLLECTIVE] 009", url: "https://soundcloud.com/suimamusic/the-kollective-009" },
  { title: "[THE KOLLECTIVE] 008", url: "https://soundcloud.com/suimamusic/kollective-008" },
  { title: "[THE KOLLECTIVE] 007", url: "https://soundcloud.com/suimamusic/the-kollective-007" },
  { title: "[THE KOLLECTIVE] 006: SUIMA — Eurodance Mix", url: "https://soundcloud.com/suimamusic/vol-006-suima" },
  { title: "[THE KOLLECTIVE] 005: WILLY XO — Garage House", url: "https://soundcloud.com/suimamusic/kollective-vol-005" },
  { title: "[THE KOLLECTIVE] 003: Hayden — Hard House", url: "https://soundcloud.com/suimamusic/the-kollective-003" },
  { title: "[THE KOLLECTIVE] 002: CØB — Eurodance", url: "https://soundcloud.com/suimamusic/the-kollective-002" },
  { title: "[THE KOLLECTIVE] 001: SUIMA — Eurodance", url: "https://soundcloud.com/suimamusic/kollective-001" },
];

const tabs: { id: Tab; label: string }[] = [
  { id: "soundcloud", label: "SoundCloud" },
  { id: "youtube", label: "YouTube" },
];

export default function RadioPage() {
  const [tab, setTab] = useState<Tab>("soundcloud");

  return (
    <div className="min-h-[85vh]">
      <PageHeader
        label="Live from NYC"
        title="Radio"
        intro="A radio show exploring the sounds, culture, and creative energy of New York City. Curated mixes, artist spotlights, and unreleased tracks."
        aside={`${soundcloudEpisodes.length} episodes`}
      />

      <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20">
        <div className="mb-8 flex w-fit rounded-sm border border-line p-1" role="group" aria-label="Where to listen">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              aria-pressed={tab === t.id}
              className={`font-wide rounded-[2px] px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider transition-colors ${
                tab === t.id ? "bg-accent text-ink" : "text-muted hocus:text-paper"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "soundcloud" ? (
          <ul className="flex flex-col gap-4">
            {soundcloudEpisodes.map((ep) => (
              <li key={ep.url} className="overflow-hidden rounded-sm border border-line bg-raised">
                <iframe
                  title={ep.title}
                  width="100%"
                  height="166"
                  scrolling="no"
                  frameBorder="no"
                  allow="autoplay"
                  loading="lazy"
                  src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(ep.url)}&color=%23FF3EA5&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false`}
                  className="block"
                />
              </li>
            ))}
          </ul>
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
