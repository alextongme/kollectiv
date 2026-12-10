import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { eventDateParts, formatEventDate, isPast, orderEvents } from "../lib/events";

const now = new Date("2026-12-09T12:00:00Z");
const event = (title: string, date: string | null) => ({ title, date: date ? new Date(date) : null });

describe("event order", () => {
  test("upcoming soonest first, then undated, then past most recent first", () => {
    const events = [
      event("old party", "2026-06-13T02:00:00Z"),
      event("no date", null),
      event("far off", "2027-04-10T02:00:00Z"),
      event("last month", "2026-11-14T03:00:00Z"),
      event("next month", "2027-01-16T03:00:00Z"),
    ];

    assert.deepEqual(
      orderEvents(events, now).map((e) => e.title),
      ["next month", "far off", "no date", "last month", "old party"]
    );
  });

  test("an event with no date is never past, so its page still renders", () => {
    assert.equal(isPast({ date: null }, now), false);
    assert.deepEqual(orderEvents([{ date: null }], now), [{ date: null }]);
  });

  test("accepts dates as strings, the way the JSON API returns them", () => {
    assert.equal(isPast({ date: "2026-11-14T03:00:00.000Z" }, now), true);
    assert.equal(isPast({ date: "2027-01-16T03:00:00.000Z" }, now), false);
  });

  test("shows the date and hour in New York time", () => {
    assert.equal(formatEventDate("2027-01-16T03:00:00.000Z"), "Fri, Jan 15, 2027 · 10 PM");
    assert.equal(formatEventDate("2027-01-16T03:30:00.000Z"), "Fri, Jan 15, 2027 · 10:30 PM");
  });

  test("splits the date for the ticket stub, still in New York time", () => {
    assert.deepEqual(eventDateParts("2027-01-16T03:00:00.000Z"), {
      weekday: "Fri",
      day: "15",
      month: "Jan",
      year: "2027",
      time: "10 PM",
    });
  });
});
