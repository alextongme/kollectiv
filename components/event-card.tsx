import Image from "next/image";
import { EventMeta } from "@/components/event-meta";

type Event = {
  id: number;
  title: string | null;
  description: string | null;
  imageUrl: string | null;
  date: Date | string | null;
  venue: string | null;
};

// An event as a flat card: flyer photo, date and venue, title, details.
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
    <article className="flex flex-col overflow-hidden rounded-sm border border-line bg-raised">
      {event.imageUrl && (
        <div className="relative aspect-[16/9] w-full border-b border-line">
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
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <EventMeta date={event.date} venue={event.venue} past={past} />
        <h3 className="font-heading text-2xl font-bold leading-tight text-paper">
          {event.title}
        </h3>
        {event.description && (
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{event.description}</p>
        )}
        {children}
      </div>
    </article>
  );
}
