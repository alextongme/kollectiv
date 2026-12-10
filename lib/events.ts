type Dated = { date: Date | string | null };

const time = (event: Dated) => (event.date ? new Date(event.date).getTime() : null);

export function isPast(event: Dated, now: Date) {
  const t = time(event);
  return t !== null && t < now.getTime();
}

// Upcoming events first, soonest first; then events with no date; then past
// events, most recent first.
export function orderEvents<T extends Dated>(events: T[], now: Date): T[] {
  const upcoming = events.filter((e) => time(e) !== null && !isPast(e, now));
  const undated = events.filter((e) => time(e) === null);
  const past = events.filter((e) => isPast(e, now));
  upcoming.sort((a, b) => time(a)! - time(b)!);
  past.sort((a, b) => time(b)! - time(a)!);
  return [...upcoming, ...undated, ...past];
}

const zone = "America/New_York";

// "10 PM", or "10:30 PM" when it isn't on the hour, in New York time.
function formatEventTime(d: Date) {
  return d.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: d.getUTCMinutes() === 0 ? undefined : "2-digit",
    timeZone: zone,
  });
}

// "Sat, Jan 16, 2027 · 10 PM", in New York time.
export function formatEventDate(date: Date | string) {
  const d = new Date(date);
  const day = d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: zone,
  });
  return `${day} · ${formatEventTime(d)}`;
}

// The same date in pieces, for the ticket stub on an event card.
export function eventDateParts(date: Date | string) {
  const d = new Date(date);
  const part = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-US", { ...o, timeZone: zone });
  return {
    weekday: part({ weekday: "short" }),
    day: part({ day: "numeric" }),
    month: part({ month: "short" }),
    year: part({ year: "numeric" }),
    time: formatEventTime(d),
  };
}
