import Link from "next/link";
import { eventDateParts } from "@/lib/events";

// The "Past" tag, start time and venue above an event's title. The date itself
// is on the card's ticket stub. Renders nothing for an event with neither a
// date nor a venue. Given the event's artist, it links to their page.
export function EventMeta({
  date,
  venue,
  past,
  artist,
}: {
  date: Date | string | null;
  venue: string | null;
  past: boolean;
  artist?: { username: string } | null;
}) {
  if (!date && !venue && !artist) return null;

  return (
    <div className="font-wide mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold uppercase tracking-wider">
      {past && (
        <span className="rounded-sm border border-line px-2 py-0.5 text-faint">
          Past
        </span>
      )}
      {date && (
        <span className={past ? "text-faint" : "text-paper"}>{eventDateParts(date).time}</span>
      )}
      {venue && <span className="text-muted">{venue}</span>}
      {artist && (
        <Link
          href={`/artists/${encodeURIComponent(artist.username)}`}
          className="text-riso-aqua transition-colors hocus:text-paper"
        >
          {artist.username}
        </Link>
      )}
    </div>
  );
}
