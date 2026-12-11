// A post's body is plain text, split into paragraphs by blank lines. A
// paragraph that is nothing but a YouTube link becomes a player, and one that
// is nothing but a link to a photo becomes the photo, so an artist can add
// either from the post form without any markup.
export type Block =
  | { kind: "text"; text: string }
  | { kind: "youtube"; id: string; start: number }
  | { kind: "image"; src: string };

const YOUTUBE =
  /^https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/watch\?\S*?\bv=|youtu\.be\/|youtube\.com\/(?:embed|live|shorts)\/)([\w-]{11})(\S*)$/;

// A photo on this site, or any https photo link.
const IMAGE = /^(?:\/images\/[\w./-]+|https:\/\/\S+)\.(?:jpe?g|png|webp|avif)(?:\?\S*)?$/i;

/** Seconds from a YouTube link's t= or start= ("90", "90s", "1m30s"); 0 if none. */
function startOf(rest: string) {
  const match = rest.match(/[?&#](?:t|start)=(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?(?:&|$)/);
  if (!match) return 0;
  const [, h = "0", m = "0", s = "0"] = match;
  return Number(h) * 3600 + Number(m) * 60 + Number(s);
}

export function parseBlocks(content: string | null | undefined): Block[] {
  const blocks: Block[] = [];
  for (const raw of (content ?? "").split(/\n\s*\n/)) {
    const paragraph = raw.trim();
    if (!paragraph) continue;

    const video = paragraph.match(YOUTUBE);
    if (video) {
      blocks.push({ kind: "youtube", id: video[1], start: startOf(video[2]) });
      continue;
    }
    if (IMAGE.test(paragraph)) {
      blocks.push({ kind: "image", src: paragraph });
      continue;
    }

    // Runs of text stay one block, so they render exactly as before.
    const last = blocks[blocks.length - 1];
    if (last?.kind === "text") last.text += `\n\n${paragraph}`;
    else blocks.push({ kind: "text", text: paragraph });
  }
  return blocks;
}
