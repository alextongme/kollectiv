import { prisma } from "@/lib/prisma";
import { isPast, orderEvents } from "@/lib/events";
import { DemoSignup } from "@/components/demo-signup";
import { EventCard } from "@/components/event-card";
import { PageHeader, SectionTitle } from "@/components/page-header";

export const dynamic = "force-dynamic";

export default async function EventsPage() {
  const now = new Date();
  const events = orderEvents(
    await prisma.event.findMany({
      include: { artist: { select: { username: true } } },
      orderBy: { createdAt: "desc" },
    }),
    now
  );
  const upcoming = events.filter((e) => e.date && !isPast(e, now));
  const tba = events.filter((e) => !e.date);
  const past = events.filter((e) => isPast(e, now));
  const groups = [
    { id: "upcoming", title: "Upcoming", events: upcoming },
    { id: "tba", title: "Date TBA", events: tba },
  ].filter((g) => g.events.length > 0);

  return (
    <div className="tone-yellow">
      <PageHeader
        label="NYC"
        title="Events"
        intro="Parties, shows, and gatherings across New York City."
        aside={upcoming.length > 0 ? `${upcoming.length} coming up` : undefined}
      />

      {events.length > 0 ? (
        <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20">
          {groups.map((group, g) => (
            <section key={group.id} aria-labelledby={`events-${group.id}`} className={g > 0 ? "mt-16 sm:mt-24" : undefined}>
              <SectionTitle id={`events-${group.id}`}>{group.title}</SectionTitle>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {group.events.map((event, i) => (
                  <EventCard key={event.id} event={event} past={false} priority={g === 0 && i < 2}>
                    <div className="mt-auto pt-6">
                      <p className="font-wide mb-2 text-[11px] font-bold uppercase tracking-wider text-muted">
                        Guest list
                      </p>
                      <DemoSignup type="tel" placeholder="Your number" label="Phone number for the guest list" variant="secondary" />
                    </div>
                  </EventCard>
                ))}
              </div>
            </section>
          ))}

          {past.length > 0 && (
            <section aria-labelledby="events-past" className={groups.length > 0 ? "mt-16 sm:mt-24" : undefined}>
              <SectionTitle id="events-past">Past</SectionTitle>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {past.map((event) => (
                  <EventCard key={event.id} event={event} past />
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        <div className="flex min-h-[50vh] items-center justify-center">
          <p className="font-wide text-lg font-bold uppercase text-faint">No events yet. Stay tuned.</p>
        </div>
      )}
    </div>
  );
}
