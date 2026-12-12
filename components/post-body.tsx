import Image from "next/image";
import { parseBlocks } from "@/lib/post-blocks";
import { creditFor } from "@/lib/photo-credits";
import { YouTubeEmbed } from "@/components/youtube-embed";
import { PhotoCredit } from "@/components/photo-credit";
import { canOptimize } from "@/lib/image-hosts";

// A post's text, with any YouTube links and photo links on a line of their
// own turned into players and photos (see lib/post-blocks.ts).
export function PostBody({ content }: { content: string | null }) {
  return (
    <div className="text-[17px] leading-[1.85] text-paper/85 sm:text-[18px]">
      {parseBlocks(content).map((block, i) => {
        if (block.kind === "youtube") {
          return (
            <div key={i} className="my-10">
              <YouTubeEmbed id={block.id} start={block.start} />
            </div>
          );
        }
        if (block.kind === "image") {
          const credit = creditFor(block.src);
          return (
            <figure key={i} className="my-10">
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-sm border border-line bg-raised">
                <Image
                  src={block.src}
                  unoptimized={!canOptimize(block.src)}
                  alt={credit?.shows ?? ""}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 768px"
                />
              </div>
              {credit && (
                <figcaption className="mt-3 text-[13px] leading-relaxed text-faint">
                  {credit.shows}. <PhotoCredit credit={credit} />
                </figcaption>
              )}
            </figure>
          );
        }
        return (
          <div key={i} className="whitespace-pre-line">
            {block.text}
          </div>
        );
      })}
    </div>
  );
}
