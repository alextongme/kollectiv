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
    <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-[var(--font-heading)] text-[12px] font-bold uppercase tracking-wide">
      {past && (
        <span className="rounded-full border border-[var(--color-border)] px-2.5 py-0.5 text-[var(--color-text-faint)]">
          Past
        </span>
      )}
      {date && (
        <time
          dateTime={new Date(date).toISOString()}
          className={past ? "text-[var(--color-text-faint)]" : "text-[var(--color-accent)]"}
        >
          {formatEventDate(date)}
        </time>
      )}
      {venue && <span className="text-[var(--color-text-muted)]">{venue}</span>}
    </div>
  );
}
