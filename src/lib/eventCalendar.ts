import { getTodayCentralDateString } from "./dateUtils";

export function categorizeEvents<T extends { event_date: string }>(events: T[], today = getTodayCentralDateString()) {
  return {
    upcomingEvents: events.filter((event) => event.event_date >= today),
    pastEvents: events.filter((event) => event.event_date < today),
  };
}