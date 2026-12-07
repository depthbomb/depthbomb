import { mkdir, readFile, writeFile } from "node:fs/promises";
import { holidays, phases, sceneAsset } from "./beach-calendar.ts";
import { eventArtwork } from "./beach-event-art.ts";
import { eventStagesForPhase } from "./beach-events.ts";
import { holidayDetails } from "./beach-holidays.ts";
import { defaultMoon, moonDisc, moonLighting, moons, showsMoon } from "./beach-moon.ts";
import { overcastColors } from "./beach-weather.ts";

const template = (await readFile(new URL("../assets/time-of-day.template.svg", import.meta.url), "utf8")).replaceAll("\r\n", "\n");
const output = new URL("../assets/beach/", import.meta.url);

// Color each surface separately so the light reaches the sand, water and foliage.
const swatches = {
  sky: ["SKY_HIGH", "SKY_MID", "SKY_LOW", "CLOUD_LIGHT", "CLOUD_SHADE", "LIGHT"],
  island: ["FAR_RIDGE", "ISLAND", "RIDGE_LIGHT", "RIDGE_SHADE", "GROVE"],
  sea: ["DEEP", "OCEAN", "SHALLOWS", "FOAM"],
  beach: ["WET_SAND", "SAND", "DRY_SAND", "TRUNK", "BARK_LIGHT"],
  plants: ["LEAF", "LEAF_LIGHT", "FLOWER", "SAIL", "PUMPKIN"]
};

const palettes = {
  night: {
    sky: "101831 243054 576281 66738d 364566 d3eaf1",
    island: "404b69 283c57 405470 1d3046 172f40",
    sea: "3b506d 234961 355e70 91adba",
    beach: "4c616f 687482 414959 131e30 394252",
    plants: "101f2c 294551 8c5669 a7b5c0 a65937"
  },
  dawn: {
    sky: "313660 827899 f3b699 b5a3bb 777892 ffe2ba",
    island: "8e8499 555b79 80778b 464967 384c61",
    sea: "92889c 647c96 749aab c3bdc4",
    beach: "a09ca8 bcb0af 88848d 302c43 685563",
    plants: "223545 475961 b76b71 d1bdad af6544"
  },
  sunrise: {
    sky: "847faa f2aa9a ffd996 ffdbc2 ca969e fff0b6",
    island: "a9989d 666e81 ae9292 525970 485e69",
    sea: "9a9aa1 78969c 93b8b4 f4ddc7",
    beach: "d1ad99 edc8a9 d3ac98 423647 8b6359",
    plants: "243e44 5a705f db7769 f9dab1 c47640"
  },
  morning: {
    sky: "599cc0 a1d5d7 f6e1b2 fff1d5 c2cfd0 fff3c7",
    island: "94afb1 477879 7a9c8c 3b686b 355e5c",
    sea: "6b9eac 429caa 7ecbbc dbebd2",
    beach: "c8b59d f1d8b0 dabc96 4e4845 9b7f65",
    plants: "204e48 5c8967 e78169 f5e4c2 d98643"
  },
  day: {
    sky: "3b94bc 8dcfda c9e8dc fff5dc b3cfd3 fff4cb",
    island: "8cafb0 427879 71a291 366569 325f57",
    sea: "4c95a4 269aa5 69cbb6 e0f2df",
    beach: "c3b59b f3dbb2 e3c7a0 4c4641 9a8063",
    plants: "174b43 589264 e6725b f9edcb da8843"
  },
  gold: {
    sky: "678eb8 e5b398 ffda9a fce1b5 c7aaa6 ffe9ab",
    island: "aeaca9 657c7b 536e70 9c9a7d 415d59",
    sea: "92a2a2 68a09d 9bbfa9 f4dec0",
    beach: "c9ab8d edcb9c d3af85 514144 93775d",
    plants: "324d48 738367 d98360 f9dfac cb814a"
  },
  sunset: {
    sky: "62679c dd8387 ffc078 ffd7a1 bc8594 ffe59b",
    island: "af8f96 696581 535771 9d8390 4a5363",
    sea: "a88b99 877f96 a698a0 f4c8b1",
    beach: "c89e90 eab698 c99b8e 433247 85605e",
    plants: "30394a 5f6567 d47369 f5cb9f c17748"
  },
  dusk: {
    sky: "32365e 866486 ee9b88 d0a0aa 856c8b ffd7ab",
    island: "947c94 5a5775 4c4969 79708b 41485b",
    sea: "947b8e 6a6988 88809a d6b4ba",
    beach: "a28d9b bca0a0 948394 322d42 685666",
    plants: "2b3445 50555f b26874 d5b4ae ab6c44"
  }
};

// Coordinates are art direction for each solar phase; the sea horizon is y=144.
const lighting: Record<string, { palette: keyof typeof palettes, x: number, y: number, stars: number, glint: number }> = {
  night:           { palette: "night",   x: 373, y: 42,  stars: .92, glint: .68 },
  dawn:            { palette: "dawn",    x: 187, y: 155, stars: .28, glint: .21 },
  sunrise:         { palette: "sunrise", x: 205, y: 137, stars: 0,   glint: .85 },
  "early-morning": { palette: "morning", x: 248, y: 97,  stars: 0,   glint: .69 },
  morning:         { palette: "day",     x: 329, y: 52,  stars: 0,   glint: .52 },
  midday:          { palette: "day",     x: 448, y: 24,  stars: 0,   glint: .49 },
  afternoon:       { palette: "day",     x: 599, y: 53,  stars: 0,   glint: .53 },
  "golden-hour":   { palette: "gold",    x: 651, y: 99,  stars: 0,   glint: .75 },
  sunset:          { palette: "sunset",  x: 732, y: 132, stars: 0,   glint: .85 },
  dusk:            { palette: "dusk",    x: 714, y: 155, stars: .29, glint: .23 }
};

function getColors(palette: Record<string, string>) {
  const colors: Record<string, string> = {};
  for (const [group, names] of Object.entries(swatches)) {
    const values = palette[group].split(" ");
    if (values.length !== names.length) {
      throw new Error(`Wrong number of colors in ${group}.`);
    }

    names.forEach((name, i) => {
      colors[name] = `#${values[i]}`;
    });
  }

  return colors;
}

function one(value: number) {
  return Number(value.toFixed(1));
}

function palmFrond() {
  const blades = ["M0 1Q43-37 99 16Q52-31 0 3Z"];
  for (let i = 1; i <= 18; i++) {
    const t = i / 20;
    const x = 99 * t;
    const y = -64 * t * (1 - t) + 16 * t * t;
    const length = 7 + 19 * Math.sin(Math.PI * t);
    const reach = 10 + 7 * Math.sin(Math.PI * t);
    // Two ranks of leaflets twist around the rib; ragged tips droop to leeward.
    blades.push(`M${one(x)} ${one(y)}q${one(reach * .36)} 5 ${one(reach)} ${one(length)}q-1 -10 ${one(3 - reach)} ${one(-length)}Z`);
    blades.push(`M${one(x)} ${one(y + .7)}q2 -7 ${one(reach)} ${one(-length * .48)}q-6 0 ${one(3 - reach)} ${one(length * .48)}Z`);
  }

  return blades.join("");
}

function scatteredPath(count: number, draw: (random: () => number) => string) {
  let seed = 811;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  return Array.from({ length: count }, () => draw(random)).join("");
}

const texture = {
  FROND: palmFrond(),
  STAR_FIELD: scatteredPath(88, random => {
    const x = one(random() * 900);
    const y = one(random() * 140);
    const r = one(.52 + random() * .88);
    return `M${x} ${y}l${r} -${r} ${r} ${r} -${r} ${r}Z`;
  }),
  RIPPLES: scatteredPath(100, random => {
    const x = one(random() * 900);
    const depth = random();
    const y = one(145 + 96 * depth);
    const length = one(3 + random() * (6 + depth * 28));
    return `M${x} ${y}q${one(length / 3)} -1 ${length} 0`;
  }),
  SAND_GRAIN: scatteredPath(104, random => {
    const x = one(40 + random() * 650);
    const y = one(179 + x * .09 + random() * 48);
    return `M${x} ${y}l${one(1 + random() * 3)} -.6 1.3 1Z`;
  }),
  REFLECTION: scatteredPath(64, random => {
    const depth = random();
    const x = one((random() - .5) * (9 + depth * 83));
    const y = one(1 + depth * 92);
    const width = one(2 + random() * (5 + depth * 15));
    return `M${x} ${y}l${width} -.5 -1.8 ${one(.7 + depth)}Z`;
  })
};

function luminary(phase: string, { x, y }: { x: number, y: number }, light: string, moon: string) {
  const night = phase === "night";
  const illumination = night ? moonLighting(moon) : 1;
  if (!illumination) {
    return "";
  }

  const halo = night ? 32 + 28 * illumination : 125;
  let disc = "";
  if (night) {
    disc = moonDisc(moon, light);
  }
  else if (phase !== "dusk" && phase !== "dawn") {
    disc = `<circle r="13.5" fill="${light}"/>`;
  }

  return `<g transform="translate(${x} ${y})"><ellipse rx="${halo}" ry="${halo * .87}" fill="url(#halo)" opacity="${.42 + .58 * illumination}"/>${disc}</g>`;
}

function render(phase: string, holiday: string, event: string | null, moon: string) {
  const light = lighting[phase];
  const colors = getColors(palettes[light.palette]);
  const storm = event === "storm";
  const wet = storm || event === "rain";
  if (wet) {
    overcastColors(colors, storm);
  }

  const moonlit = showsMoon(phase, event);
  const illumination = moonlit ? moonLighting(moon) : 0;
  if (moonlit) {
    for (const surface of ["DEEP", "OCEAN", "SHALLOWS", "FOAM", "SAND", "WET_SAND", "DRY_SAND"]) {
      const channels = colors[surface].slice(1).match(/../g)!;
      colors[surface] = "#" + channels.map(channel => {
        const brightness = parseInt(channel, 16) * (.64 + .56 * illumination);
        return Math.min(255, Math.round(brightness)).toString(16).padStart(2, "0");
      }).join("");
    }
  }

  if (phase === "afternoon") {
    [colors.RIDGE_LIGHT, colors.RIDGE_SHADE] = [colors.RIDGE_SHADE, colors.RIDGE_LIGHT];
  }

  const details = holidayDetails(holiday, phase);
  const position = phases.indexOf(phase);
  const values: Record<string, string | number> = {
    ...texture,
    ...colors,
    LUMINARY: wet ? "" : luminary(phase, light, colors.LIGHT, moon),
    STARS: wet ? 0 : light.stars,
    GLINT: moonlit ? .88 * illumination : wet ? .08 : light.glint,
    GLINT_WIDTH: moonlit ? .45 + 1.65 * illumination : 1,
    WIND_MIN: storm ? -4 : -2,
    WIND_MAX: storm ? 11 : 3,
    MIRRORED_MIN: storm ? 4 : 2,
    MIRRORED_MAX: storm ? -11 : -3,
    WIND_PERIOD: storm ? 1.9 : 5.1,
    DROOPING_FROND: "rotate(42) scale(.94 1)",
    LIGHT_X: light.x,
    FAR_OFFSET: (position * 109 + 10) % 900,
    NEAR_OFFSET: (position * 163 + 55) % 900
  };

  const layers: Record<string, string> = {
    HOLIDAY_DEFS: details.defs ?? "",
    SKY_DETAILS: details.sky ?? "",
    HOLIDAY_SHORE: details.shore ?? "",
    HOLIDAY_TRUNK: details.trunk ?? "",
    HOLIDAY_FROND: details.frond ?? "",
    HOLIDAY_MOTION: details.motion ?? "",
    HOLIDAY_KEYFRAMES: details.keyframes ?? "",
    EVENT_KEYFRAMES: "",
    EVENT_MOTION: "",
    SKY_EVENT: "",
    WATER_EVENT: "",
    SUBMERGED_EVENT: "",
    SHORE_EVENT: "",
    TRUNK_LIGHT: "",
    PALM_EVENT: "",
    FOREGROUND_WEATHER: "",
    ...eventArtwork(event, phase)
  };
  const scene = template.replace(/{{([A-Z_]+)}}/g, (token, key) => layers[key] ?? token);
  const svg = scene.replace(/{{([A-Z_]+)}}/g, (_, key) => {
    if (!Object.hasOwn(values, key)) {
      throw new Error(`Unknown SVG token: ${key}`);
    }

    return String(values[key]);
  });

  return svg.replace(/[ \t]+$/gm, "");
}

let count = 0;
for (const holiday of holidays) {
  await mkdir(new URL(`${holiday}/events/`, output), { recursive: true });
  for (const phase of phases) {
    for (const event of [null, ...eventStagesForPhase(phase, holiday)]) {
      for (const moon of showsMoon(phase, event) ? moons : [defaultMoon]) {
        const asset = new URL(sceneAsset(phase, holiday, event, moon), output);
        await writeFile(asset, render(phase, holiday, event, moon));
        count++;
      }
    }
  }
}

console.log(`Rendered ${count} beach scenes.`);
