/** Creates a function that writes a time as "3:42 PM EST". The zone's rules cover daylight saving. */
export function createClock(timeZone: string): (time: number) => string {
  const format = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });
  // Some browsers put a narrow no-break space before PM.
  return (time) => format.format(time).replace(/\s/g, " ");
}

const MINUTE = 60_000;

/** Milliseconds until the clock shows the next minute. */
export function untilNextMinute(time: number): number {
  return MINUTE - (time % MINUTE);
}
