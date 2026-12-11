import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { PhotoCredit } from "@/components/photo-credit";
import { credits } from "@/lib/photo-credits";

export const metadata: Metadata = { title: "Photo credits — THE KOLLECTIVE" };

// Every photo on the site with its author and licence, so the cards and event
// flyers that have no room for a caption are credited too.
export default function CreditsPage() {
  return (
    <div className="tone-violet min-h-[85vh]">
      <PageHeader
        label="Thank you"
        title="Photo credits"
        intro="Real clubs, real parties, real booths. Every photo here was shared by its photographer under a free licence on Wikimedia Commons."
        aside={`${credits.length} photos`}
      />
      <ul className="mx-auto grid max-w-[1400px] gap-x-6 gap-y-10 px-5 py-14 sm:grid-cols-2 sm:px-8 sm:py-20 lg:grid-cols-4">
        {credits.map((credit) => (
          <li key={credit.file}>
            <div className="relative aspect-[3/2] overflow-hidden rounded-sm border border-line bg-raised">
              <Image
                src={credit.file}
                alt={credit.shows}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            </div>
            <p className="mt-3 text-[14px] leading-snug text-paper">{credit.shows}</p>
            <p className="mt-1 text-[13px] leading-relaxed text-faint">
              <PhotoCredit credit={credit} />
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
