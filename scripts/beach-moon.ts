import type { ChicagoDate } from "./beach-calendar.ts";
// NASA GSFC lists this new moon in UT. A mean synodic month is sufficient for
// eight illustrated phases; no ephemeris or network request is needed on the Pi.
// https://eclipse.gsfc.nasa.gov/phase/phases2001.html
const epoch = Date.UTC(2026, 0, 18, 19, 52);
const lunationMs = 29.53059 * 86_400_000;

export const moons = [
  "new-moon", "waxing-crescent", "first-quarter", "waxing-gibbous",
  "full-moon", "waning-gibbous", "last-quarter", "waning-crescent"
];
export const defaultMoon = "waxing-crescent";

export function showsMoon(phase: string, event: string | null) {
  return phase === "night" && event !== "storm" && event !== "rain";
}

export function nightMoon({ year, month, day, hour }: ChicagoDate) {
  // Sample the middle of this Chicago night once on both sides of midnight.
  const midnight = Date.UTC(year, month - 1, day + Number(hour >= 12), 6);
  const eighths = Math.round((midnight - epoch) / lunationMs * moons.length);
  return moons[(eighths % moons.length + moons.length) % moons.length];
}

export function moonLighting(moon: string) {
  const index = moons.indexOf(moon);
  return (1 - Math.cos(index * Math.PI / 4)) / 2;
}

export function moonDisc(moon: string, color: string) {
  if (moon === "new-moon") {
    return "";
  }

  if (moon === "full-moon") {
    return `<circle r="14" fill="${color}"/>`;
  }

  // Draw the lit hemisphere between the outer limb and an elliptical terminator.
  const illumination = moonLighting(moon);
  const radius = Math.abs(1 - 2 * illumination) * 14;
  const terminator = radius < .01 ? "V-14" : `A${radius.toFixed(2)} 14 0 0 ${Number(illumination > .5)} 0-14`;
  const flip = moons.indexOf(moon) > 4 ? -1 : 1;
  return `<path transform="scale(${flip} 1)" d="M0-14A14 14 0 0 1 0 14${terminator}Z" fill="${color}"/>`;
}
