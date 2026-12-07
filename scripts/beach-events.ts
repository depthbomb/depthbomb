import type { ChicagoDate } from "./beach-calendar.ts";
import { createHash } from "node:crypto";

// A beach day starts at dawn and ends with the following night.
const allPhases = ["dawn", "sunrise", "early-morning", "morning", "midday", "afternoon", "golden-hour", "sunset", "dusk", "night"];
const darkPhases = ["dawn", "dusk", "night"];
const daylight = ["early-morning", "morning", "midday", "afternoon", "golden-hour"];
const rainbowPhases = ["sunrise", "early-morning", "morning", "afternoon", "golden-hour", "sunset"];
const dayMs = 86_400_000;
// Appending an event in place of a quiet slot preserves the dates of existing sightings.
const quietWeight = 5;
const events = [
  {
    phases: allPhases,
    stages: ["ferry-arriving", "ferry-departing"]
  },
  {
    phases: allPhases,
    stages: ["plane-arriving", "plane-departing"]
  },
  {
    phases: darkPhases,
    stages: ["shooting-star"]
  },
  {
    phases: allPhases,
    stages: ["dolphins"]
  },
  {
    phases: darkPhases,
    stages: ["glowing-surf"]
  },
  {
    phases: allPhases,
    stages: ["crab"]
  },
  {
    phases: allPhases,
    stages: ["fresh-footprints", "fading-footprints"]
  },
  {
    phases: ["early-morning", "morning", "midday", "afternoon", "golden-hour"],
    stages: ["sandcastle", "eroded-sandcastle"]
  },
  {
    phases: allPhases,
    stages: ["rain"]
  },
  {
    phases: allPhases,
    stages: ["storm"]
  },
  {
    phases: darkPhases,
    stages: ["party-yacht"]
  }
];

// A second draw on previously quiet dates keeps existing sightings on their dates.
const extraEvents = [
  { phases: allPhases, stages: ["sandbar", "split-sandbar"] },
  null, // Keep this draw quiet so the other sightings retain their dates.
  { phases: daylight, stages: ["kitesurfer"] },
  { phases: allPhases, stages: ["bottle-afloat", "bottle-ashore"] },
  { phases: ["dusk", "night"], stages: ["bonfire", "embers"] },
  { phases: daylight, stages: ["manta-ray"] },
  { phases: allPhases, stages: ["falling-coconut", "fallen-coconut"] },
  { phases: daylight, stages: ["flying-fish"] },
  { phases: daylight, stages: ["whale"] }
];

const descriptions: Record<string, string> = {
  "ferry-arriving": "An island ferry enters the lagoon.",
  "ferry-departing": "The island ferry passes the far headland.",
  "plane-arriving": "A floatplane flies in over the palms.",
  "plane-departing": "The floatplane climbs past the island.",
  "shooting-star": "A shooting star streaks across the sky.",
  dolphins: "A pod of dolphins leaps from the water.",
  "glowing-surf": "Blue-green bioluminescence flickers along the surf.",
  crab: "A red shore crab scuttles across the sand.",
  "fresh-footprints": "Fresh bare footprints follow the waterline.",
  "fading-footprints": "The tide is washing away a trail of footprints.",
  sandcastle: "A sandcastle stands at the edge of the water.",
  "eroded-sandcastle": "The tide has worn the sandcastle down to one broken tower.",
  "party-yacht": "A yacht lies at anchor offshore, with colored deck strobes and spotlights sweeping overhead.",
  sandbar: "Low tide reveals a crescent sandbar offshore.",
  "split-sandbar": "The returning tide divides the sandbar into two islets.",
  rainbow: "A partial rainbow hangs opposite the sun as the last drops of a shower fall.",
  kitesurfer: "A kitesurfer carves a white wake beneath a banking crescent kite.",
  "bottle-afloat": "A green glass bottle with a rolled message bobs beyond the foam.",
  "bottle-ashore": "The tide has left the green bottle tilted in the wet sand.",
  bonfire: "A driftwood fire lights the sand and the trunk of a nearby palm.",
  embers: "The driftwood fire has settled into a bed of amber embers.",
  "manta-ray": "A manta ray glides through the shallows beneath the surface ripples.",
  "ghost-ship-lantern": "A lone green bow lantern drifts into the cove at dusk.",
  "ghost-pirate-ship": "A ghost pirate ship with tattered sails and a green bow lantern passes the headland.",
  "flying-fish": "Silver flying fish skip across the lagoon, each leaving a tiny splash.",
  "falling-coconut": "A gust shakes a coconut loose from the left palm.",
  "fallen-coconut": "The fallen coconut rests on the sand beside the palm.",
  whale: "Beyond the reef, a whale spouts and then raises its tail flukes to dive."
};

function warmSeason(month: number) {
  return month >= 3 && month <= 8;
}

function dailyPlan(day: number) {
  const date = new Date(day);
  const seed = createHash("sha256").update(`depthbomb/beach-events/v1/${day}`).digest();
  const available = events.filter(event => event.stages[0] !== "storm" || warmSeason(date.getUTCMonth() + 1));
  const slot = seed.readUInt32BE(0) % (available.length + quietWeight);
  const event = available[slot] ?? extraEvents[seed.readUInt16BE(10) % extraEvents.length];
  if (!event) {
    return null;
  }

  const kind = event.stages[0];
  const allDay = kind === "storm" && seed[8] % 3 === 0;
  let duration = event.stages.length;
  if (kind === "storm") {
    duration = allDay ? allPhases.length : 2 + seed[9] % 4;
  }
  else if (kind === "rain") {
    duration = 1 + seed[9] % 3;
  }

  return {
    event,
    allDay,
    duration,
    first: seed.readUInt32BE(4) % (event.phases.length - duration + 1)
  };
}

function plannedStage(plan: ReturnType<typeof dailyPlan>, phase: string) {
  if (!plan) {
    return null;
  }

  const { event, first, duration } = plan;
  const leg = event.phases.indexOf(phase) - first;
  if (event.stages[0] === "rain" && leg === duration && rainbowPhases.includes(phase)) {
    return "rainbow";
  }

  if (leg < 0 || leg >= duration) {
    return null;
  }

  return event.stages.length === 1 ? event.stages[0] : event.stages[leg];
}

// In a Halloween week without a ferry, reserve the last unoccupied evening.
function extraPirateNight(year: number) {
  let freeNight = null;
  for (let day = 25; day <= 31; day++) {
    const date = Date.UTC(year, 9, day);
    const plan = dailyPlan(date);
    if (plan?.event.stages[0] === "ferry-arriving") {
      return null;
    }

    if (!plannedStage(plan, "dusk") && !plannedStage(plan, "night")) {
      freeNight = date;
    }
  }

  return freeNight;
}

export function eventDescription(stage: string) {
  return descriptions[stage];
}

export function eventStagesForPhase(phase: string, holiday = "ordinary") {
  const stages = [...events, ...extraEvents.filter(event => event !== null)].flatMap(({ phases, stages }) => {
    const position = phases.indexOf(phase);
    return stages.filter((_, leg) => position >= leg && position - leg <= phases.length - stages.length);
  });
  if (rainbowPhases.includes(phase)) {
    stages.push("rainbow");
  }

  if (holiday === "halloween" && (phase === "dusk" || phase === "night")) {
    stages.push(phase === "dusk" ? "ghost-ship-lantern" : "ghost-pirate-ship");
  }

  return stages;
}

export function selectEvent(phase: string, { year, month, day, hour }: ChicagoDate) {
  // UTC arithmetic here normalizes a Chicago calendar date across month boundaries.
  const today = Date.UTC(year, month - 1, day);
  const todayPlan = dailyPlan(today);
  if (todayPlan?.allDay) {
    return "storm";
  }

  // Nighttime visitors and showers continue past midnight until the next dawn.
  const beforeDawn = phase === "night" && hour < 12;
  const beachDay = beforeDawn ? today - dayMs : today;
  const plan = beforeDawn ? dailyPlan(beachDay) : todayPlan;
  if (beforeDawn && plan?.allDay) {
    return null;
  }

  const stage = plannedStage(plan, phase);
  if (beachDay >= Date.UTC(year, 9, 25) && beachDay < Date.UTC(year, 10, 1)) {
    const ferryDay = plan?.event.stages[0] === "ferry-arriving";
    if (phase === "dusk" || phase === "night") {
      if (ferryDay || (!stage && beachDay === extraPirateNight(year))) {
        if (month === 10) {
          return phase === "dusk" ? "ghost-ship-lantern" : "ghost-pirate-ship";
        }

        return null;
      }
    }

    if (ferryDay) {
      return null;
    }
  }

  if (stage === "storm" && !warmSeason(month)) {
    return null;
  }

  return stage;
}
