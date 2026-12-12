import Image from "next/image";
import { EventMeta } from "@/components/event-meta";
import { eventDateParts, formatEventDate } from "@/lib/events";

type Event = {
  id: number;
  title: string | null;
  description: string | null;
  imageUrl: string | null;
  date: Date | string | null;
  venue: string | null;
  artist?: { username: string } | null;
};

// An event as a ticket: the flyer photo, a tear line, then a stub with the
// date beside the details. Flat like every other card: no shadow, no lift.
// Anything passed as children (the guest list form) goes at the bottom.
export function EventCard({
  event,
  past,
  priority = false,
  children,
}: {
  event: Event;
  past: boolean;
  priority?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <article className="flex flex-col rounded-sm border border-line bg-raised">
      {event.imageUrl && (
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-[1px]">
          <Image
            src={event.imageUrl}
            alt=""
            fill
            className={`object-cover ${past ? "grayscale" : ""}`}
            sizes="(max-width: 640px) 100vw, 50vw"
            priority={priority}
          />
        </div>
      )}
      <div className="relative flex flex-1 flex-col p-6 sm:p-8">
        {event.imageUrl && <TearLine />}
        <div className="flex gap-4 sm:gap-7">
          <DateStub date={event.date} past={past} />
          <div className="min-w-0 flex-1">
            <EventMeta date={event.date} venue={event.venue} past={past} artist={event.artist} />
            <h3 className="font-heading text-2xl font-bold leading-tight text-paper">
              {event.title}
            </h3>
            {event.description && (
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{event.description}</p>
            )}
          </div>
        </div>
        {children}
      </div>
    </article>
  );
}

// The perforation between photo and stub: a dashed line running between two
// half-circle notches. Each notch is a page-colored circle centered on the
// card's border, cut in half so it reads as a bite out of the ticket.
function TearLine() {
  return (
    <div aria-hidden="true">
      <span className="absolute -left-[13px] -top-3 h-6 w-6 rounded-full border border-line bg-ink [clip-path:inset(0_0_0_50%)]" />
      <span className="absolute -right-[13px] -top-3 h-6 w-6 rounded-full border border-line bg-ink [clip-path:inset(0_50%_0_0)]" />
      <span className="absolute inset-x-4 top-0 border-t border-dashed border-line" />
    </div>
  );
}

// The stub: weekday, a big day, month and year. Screen readers get the whole
// date as one phrase instead of four fragments.
function DateStub({ date, past }: { date: Date | string | null; past: boolean }) {
  const small = "block text-[11px] font-bold tracking-wider";

  if (!date) {
    return (
      <p className="font-wide w-14 shrink-0 text-center uppercase sm:w-20">
        <span className={`${small} text-faint`}>Date</span>
        <span className="mt-1 block text-lg font-black leading-none text-muted sm:text-xl">TBA</span>
      </p>
    );
  }

  const d = eventDateParts(date);
  return (
    <time dateTime={new Date(date).toISOString()} className="font-wide block w-14 shrink-0 text-center uppercase sm:w-20">
      <span className="sr-only">{formatEventDate(date)}</span>
      <span aria-hidden="true" className="block">
        <span className={`${small} text-muted`}>{d.weekday}</span>
        <span className={`my-1 block text-[32px] font-black leading-none sm:text-[40px] ${past ? "text-faint" : "text-paper"}`}>
          {d.day}
        </span>
        <span className={`${small} ${past ? "text-faint" : "text-riso-yellow"}`}>{d.month}</span>
        <span className={`${small} text-faint`}>{d.year}</span>
      </span>
    </time>
  );
}
