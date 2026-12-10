import { formatEventDate } from "@/lib/events";

// The "Past" tag, date and venue above an event's title. Renders nothing for
// an event with neither a date nor a venue.
export function EventMeta({
  date,
  venue,
  past,
}: {
  date: Date | string | null;
  venue: string | null;
  past: boolean;
}) {
  if (!date && !venue) return null;

  return (
    <div className="font-wide mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold uppercase tracking-wider">
      {past && (
        <span className="rounded-sm border border-line px-2 py-0.5 text-faint">
          Past
        </span>
      )}
      {date && (
        <time
          dateTime={new Date(date).toISOString()}
          className={past ? "text-faint" : "text-accent"}
        >
          {formatEventDate(date)}
        </time>
      )}
      {venue && <span className="text-muted">{venue}</span>}
    </div>
  );
}
