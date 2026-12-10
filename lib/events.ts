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
  const hour = d.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: d.getUTCMinutes() === 0 ? undefined : "2-digit",
    timeZone: zone,
  });
  return `${day} · ${hour}`;
}
