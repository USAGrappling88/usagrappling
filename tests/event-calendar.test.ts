import { describe, expect, test } from "bun:test";
import { categorizeEvents } from "../src/lib/eventCalendar";
import { getTodayCentralDateString } from "../src/lib/dateUtils";
import { EVENT_STYLE_CONFIG } from "../src/lib/stateAbbreviations";

describe("Events calendar dates", () => {
  test("today and future events are upcoming; earlier events are past", () => {
    const events = [{ id: "past", event_date: "2026-12-01" }, { id: "today", event_date: "2026-12-02" }, { id: "future", event_date: "2027-01-10" }];
    const grouped = categorizeEvents(events, "2026-12-02");
    expect(grouped.upcomingEvents.map((event) => event.id)).toEqual(["today", "future"]);
    expect(grouped.pastEvents.map((event) => event.id)).toEqual(["past"]);
  });
  test("event moves to past when the Central calendar day advances", () => {
    const events = [{ event_date: "2026-12-02" }];
    expect(categorizeEvents(events, "2026-12-02").upcomingEvents).toHaveLength(1);
    expect(categorizeEvents(events, "2026-12-03").pastEvents).toHaveLength(1);
  });
  test("actual dates determine grouping, not an archive flag", () => {
    const events = [{ id: "future", event_date: "2027-01-10", is_archived: true }, { id: "past", event_date: "2026-01-10", is_archived: false }];
    expect(categorizeEvents(events, "2026-12-02").upcomingEvents.map((event) => event.id)).toEqual(["future"]);
    expect(categorizeEvents(events, "2026-12-02").pastEvents.map((event) => event.id)).toEqual(["past"]);
  });
  test("UTC midnight does not prematurely advance the US Central event day", () => {
    const today = getTodayCentralDateString(new Date(Date.UTC(2027, 0, 1, 2)));
    expect(today).toBe("2026-12-31");
    expect(categorizeEvents([{ event_date: "2026-12-31" }], today).upcomingEvents).toHaveLength(1);
  });
  test("style filter configuration includes all three official disciplines", () => {
    expect(EVENT_STYLE_CONFIG.sport_jiu_jitsu.label).toBe("Sport Jiu-Jitsu");
    expect(EVENT_STYLE_CONFIG.grappling.label).toBe("Grappling");
    expect(EVENT_STYLE_CONFIG.catch_wrestling.label).toBe("Catch Wrestling");
  });
});