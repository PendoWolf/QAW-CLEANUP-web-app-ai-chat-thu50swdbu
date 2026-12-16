// Pendo Track Events. The Pendo agent attaches the visitor and account to each event,
// so the properties only describe the event itself.
type TrackProperties = Record<string, string | number | boolean>;

// Adds track to the Pendo SDK type declared in global.d.ts.
declare global {
  interface Pendo {
    track(event: string, properties?: TrackProperties): void;
  }
}

/** Sends a Pendo Track Event. Does nothing if the Pendo agent isn't loaded, and never throws. */
export function trackEvent(event: string, properties?: TrackProperties): void {
  try {
    window.pendo?.track(event, properties);
  } catch (e) {
    console.warn("Pendo track failed", e);
  }
}

/** Number of days a trip spans, counting the start and end dates. */
export function tripDurationDays(startDate: string, endDate: string): number {
  const days = Math.round((Date.parse(endDate) - Date.parse(startDate)) / 86_400_000) + 1;
  return Number.isFinite(days) ? days : 0;
}
