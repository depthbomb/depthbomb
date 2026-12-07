import { eventDescription, selectEvent } from "./beach-events.ts";
import { isLanternSeason } from "./beach-festivals.ts";
import { defaultMoon, nightMoon, showsMoon } from "./beach-moon.ts";

export interface ChicagoDate {
  year: number;
  month: number;
  day: number;
  hour: number;
}

interface BeachScene {
  phase: string;
  holiday: string;
  event: string | null;
  moon?: string;
}

const CHICAGO_LATITUDE = 41.88;
const CHICAGO_LONGITUDE = -87.63;
const RAD = Math.PI / 180;
const DAY_MS = 86_400_000;
const chicagoDate = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago",
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  hourCycle: "h23"
});

const phaseDescriptions: Record<string, string> = {
  night: "A tropical cove on a moonless night",
  dawn: "First light over a tropical cove",
  sunrise: "Sunrise over a tropical cove",
  "early-morning": "A tropical cove in the early morning light",
  morning: "Morning sunshine over a tropical cove",
  midday: "A tropical cove in the midday sun",
  afternoon: "Afternoon sunshine over a tropical cove",
  "golden-hour": "Golden evening light on a tropical cove",
  sunset: "Sunset over a tropical cove",
  dusk: "The last glow of dusk over a tropical cove"
};

const holidayDescriptions: Record<string, string> = {
  ordinary: "with palms, a distant island and passing clouds",
  halloween: "with a crooked witch's hat perched on a jack-o'-lantern",
  christmas: "with lights in the palms and presents on the beach",
  "new-year": "with festival pennants for the New Year",
  "lunar-new-year": "with red paper lanterns strung between driftwood posts",
  valentine: "with a heart of seashells on the sand",
  "lunar-valentine": "with red paper lanterns and a heart of seashells on the sand"
};

function getHoliday(parts: ChicagoDate, phase: string) {
  if (parts.month === 10 && parts.day >= 25) {
    return "halloween";
  }

  if (parts.month === 12 && parts.day >= 20 && parts.day <= 26) {
    return "christmas";
  }

  if ((parts.month === 12 && parts.day === 31) || (parts.month === 1 && parts.day <= 2)) {
    return "new-year";
  }

  const valentine = parts.month === 2 && parts.day === 14 && !(phase === "night" && parts.hour < 12);
  if (isLanternSeason(parts)) {
    return valentine ? "lunar-valentine" : "lunar-new-year";
  }

  return valentine ? "valentine" : "ordinary";
}

function getPhase(date: Date) {
  // NOAA's approximate solar position equations. UTC plus longitude gives solar
  // time directly, including across civil clock changes and leap years.
  // https://gml.noaa.gov/grad/solcalc/solareqns.PDF
  const year = date.getUTCFullYear();
  const yearStart = Date.UTC(year, 0, 1);
  const yearDays = (Date.UTC(year + 1, 0, 1) - yearStart) / DAY_MS;
  const sinceJanuary = (date.getTime() - yearStart) / DAY_MS;
  const gamma = 2 * Math.PI * (sinceJanuary - 0.5) / yearDays;
  const equation = 229.18 * (0.000075 + 0.001868 * Math.cos(gamma) - 0.032077 * Math.sin(gamma)
    - 0.014615 * Math.cos(2 * gamma) - 0.040849 * Math.sin(2 * gamma));
  const declination = 0.006918 - 0.399912 * Math.cos(gamma) + 0.070257 * Math.sin(gamma)
    - 0.006758 * Math.cos(2 * gamma) + 0.000907 * Math.sin(2 * gamma)
    - 0.002697 * Math.cos(3 * gamma) + 0.00148 * Math.sin(3 * gamma);

  const utcMinutes = date.getUTCHours() * 60 + date.getUTCMinutes() + date.getUTCSeconds() / 60;
  const solarMinutes = (utcMinutes + equation + 4 * CHICAGO_LONGITUDE + 1440) % 1440;
  const hourAngle = solarMinutes / 4 - 180;
  const latitude = CHICAGO_LATITUDE * RAD;
  const elevation = Math.asin(Math.sin(latitude) * Math.sin(declination)
    + Math.cos(latitude) * Math.cos(declination) * Math.cos(hourAngle * RAD)) / RAD;

  if (elevation < -8) {
    return "night";
  }

  const rising = hourAngle < 0;
  if (elevation < -0.833) {
    return rising ? "dawn" : "dusk";
  }

  if (elevation < 6) {
    return rising ? "sunrise" : "sunset";
  }

  if (elevation < 16) {
    return rising ? "early-morning" : "golden-hour";
  }

  if (Math.abs(hourAngle) > 23) {
    return rising ? "morning" : "afternoon";
  }

  return "midday";
}

export const phases = Object.keys(phaseDescriptions);
export const holidays = Object.keys(holidayDescriptions);

export function getBanner(date: Date) {
  const { year, month, day, hour } = Object.fromEntries(chicagoDate.formatToParts(date).map(({ type, value }) => [type, Number(value)]));
  const parts = { year, month, day, hour };
  const phase = getPhase(date);
  const scene: BeachScene = {
    phase,
    holiday: getHoliday(parts, phase),
    event: selectEvent(phase, parts)
  };
  if (showsMoon(phase, scene.event)) {
    scene.moon = nightMoon(parts);
  }

  return scene;
}

export function hasDarkSky(phase: string) {
  return phase === "night" || phase === "dawn" || phase === "dusk";
}

export function scatteredShells(phase: string) {
  return ["golden-hour", "sunset", "dusk", "night"].includes(phase);
}

export function sceneDescription(phase: string, holiday: string, event: string | null, moon = defaultMoon) {
  let decorations = holiday === "new-year" && hasDarkSky(phase)
    ? "with pennants on the beach and fireworks above the island"
    : holidayDescriptions[holiday];
  if ((holiday === "valentine" || holiday === "lunar-valentine") && scatteredShells(phase)) {
    decorations += ", its seaward edge scattered by the tide";
  }

  if (event === "storm" || event === "rain") {
    const weather = event === "storm" ? "A thunderstorm rolls across" : "Light rain falls over";
    return `${weather} a tropical cove (${phase.replace("-", " ")}) ${decorations}.`;
  }

  let time = phaseDescriptions[phase];
  if (phase === "night" && moon !== "new-moon") {
    const lunarPhase = moon === "full-moon" ? "full" : moon.replaceAll("-", " ");
    time = `A tropical cove under a ${lunarPhase} moon`;
  }

  const scene = `${time} ${decorations}.`;
  return event ? `${scene} ${eventDescription(event)}` : scene;
}

export function sceneAsset(phase: string, holiday: string, event: string | null, moon = defaultMoon) {
  const name = event ? `${holiday}/events/${phase}-${event}` : `${holiday}/${phase}`;
  return showsMoon(phase, event) && moon !== defaultMoon ? `${name}-${moon}.svg` : `${name}.svg`;
}
