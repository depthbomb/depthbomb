import { shoreArtwork } from "./beach-shore.ts";
import { ghostShip } from "./beach-pirate.ts";
import { coconut, flyingFish, whale } from "./beach-wildlife.ts";
import { bottle, kitesurfer, mantaRay, sandbar } from "./beach-lagoon.ts";
import { rainArtwork, rainbowArtwork } from "./beach-weather.ts";

function ferry(arriving: boolean) {
  const x = arriving ? 260 : 620;
  return {
    WATER_EVENT: `<g id="ferry" transform="translate(${x} 154)"><g class="crossing">
      <path d="M-65 2q16-3 37-2l-2 2-24 1Zm11 4 29-2 15 1-29 2Zm44-3 38-1-6 2-29 1Z" fill="{{FOAM}}" opacity=".76"/>
      <path d="M-27-6h46l10-3-7 8-11 2h-32Z" fill="{{TRUNK}}"/>
      <path d="M-25-6h43l8-2-3 3-46 1Z" fill="{{FLOWER}}"/>
      <path d="M-21-7v-6h28l6 6Z" fill="{{SAIL}}"/>
      <path d="M-4-13v-4H6l5 4Z" fill="{{SAIL}}"/>
      <path d="M-20-10h4m2 0h4m2 0h4m2 0h4m2 0h5M0-15h6" fill="none" stroke="{{DEEP}}" stroke-width="1.6"/>
      <path d="M-16-13v-6h4l1 6Z" fill="{{FLOWER}}"/><path d="M-16-19h4v1.5h-4Z" fill="{{TRUNK}}"/>
      <path d="M8-17v-5m0 1 5 1-5 1" fill="{{FLOWER}}" stroke="{{TRUNK}}" stroke-width=".7"/>
      <circle cx="13" cy="-6.3" r="1.7" fill="{{SAIL}}"/><circle cx="13" cy="-6.3" r=".8" fill="{{FLOWER}}"/>
      <circle cx="22" cy="-7.1" r=".85" fill="{{LIGHT}}"/>
    </g></g>`,
    EVENT_MOTION: ".crossing { animation: ferry-passage 86s linear -36s infinite; }",
    EVENT_KEYFRAMES: `@keyframes ferry-passage {
      0% { transform: translateX(-180px); opacity: 0; } 6%, 94% { opacity: 1; }
      100% { transform: translateX(180px); opacity: 0; }
    }`
  };
}

function partyYacht() {
  return {
    WATER_EVENT: `<g id="party-yacht" transform="translate(617 163)">
      <defs>
        <linearGradient id="yacht-pink" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="-65">
          <stop stop-color="#ff8ecc" stop-opacity=".66"/><stop offset=".56" stop-color="#f798dc" stop-opacity=".28"/><stop offset="1" stop-color="#f798dc" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="yacht-aqua" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="-70">
          <stop stop-color="#83efe4" stop-opacity=".72"/><stop offset=".6" stop-color="#89dbfe" stop-opacity=".32"/><stop offset="1" stop-color="#89dbfe" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <g transform="translate(-32 -13)"><path class="aft-beam" d="M-1 0-36-62-18-67 1 0Z" fill="url(#yacht-pink)"/></g>
      <g transform="translate(7 -22)"><path class="bridge-beam" d="M-1 0 16-71 38-64 1 0Z" fill="url(#yacht-aqua)"/></g>
      <path d="M-42 4q36 4 75-1l-7 3q-32 4-68 1Z" fill="{{TRUNK}}" opacity=".42"/>
      <g fill="none" stroke-linecap="round">
        <path class="pink-pulse" d="m-38 6 12 .4m-17 3 22 .3m-17 3 10 .3m-5 3 9-.3" stroke="#ee89c5" stroke-width="1.3" opacity=".65"/>
        <path class="aqua-pulse" d="m2 5 15-.5m-19 4 13-.3m-7 3 14-.5m-15 4 7-.2" stroke="#79e3df" stroke-width="1.4" opacity=".73"/>
      </g>
      <path d="m-50-5 9-1 1-5q44 7 93-2L43-4q-7 5-16 7h-59q-10 0-13-5l-7-.4Z" fill="{{SAIL}}"/>
      <path d="M-44-2q45 5 91-6l-5 5q-13 7-28 7h-43q-10 0-15-6Z" fill="{{TRUNK}}"/>
      <path d="M-45-8h26l4-8h26q9 1 18 9l10 1-6 2q-39 4-78-1Z" fill="{{SAIL}}"/>
      <g stroke-linecap="round">
        <path d="m-39-9 .2-2.5m-.2 1-1.7-1.7m2 .8 1.5-2" stroke="#eca0bc" stroke-width="1.1"/>
        <path d="m-36-9 .5-2.4 1.7-1" fill="none" stroke="#9adedc" stroke-width="1.1"/>
        <circle cx="-38.8" cy="-12.7" r=".9" fill="{{SAIL}}"/><circle cx="-35.4" cy="-12.5" r=".9" fill="{{SAIL}}"/>
      </g>
      <path d="m-16-14 13 .1-2 5-14-.2Zm16 0h10q7 2 11 6l-23-1Z" fill="{{DEEP}}"/>
      <path d="m-12-17 4-6H7l10 6Z" fill="{{SAIL}}"/>
      <path d="m-7-22 10 .5 6 4-18-.5Z" fill="{{DEEP}}"/>
      <path d="m-1-24 1-7m0 3 6 1" fill="none" stroke="{{SAIL}}" stroke-width="1.2"/>
      <circle cy="-31" r="1.5" fill="{{LIGHT}}"/>
      <path d="M-46-15q9-1 18 1l-1 1h-16Z" fill="{{FLOWER}}"/>
      <path d="m-44-14 1 6m13-5-2 5m63-2 17-4v2" fill="none" stroke="{{SAIL}}" stroke-width=".85"/>
      <path d="M-16-4h4m3 0h4m3 0h4m4-.4h4m4-.6h4" stroke="#ffe2a4" stroke-width="1.2" stroke-linecap="round"/>
      <g fill="#ff80bc" class="pink-pulse">
        <circle cx="-32" cy="-13" r="4" opacity=".23"/><circle cx="-32" cy="-13" r="1.55"/>
        <circle cx="-21" cy="-8" r="1.15"/><circle cx="13" cy="-16" r="1.1"/>
      </g>
      <g fill="#96ffef" class="aqua-pulse">
        <circle cx="7" cy="-22" r="4" opacity=".21"/><circle cx="7" cy="-22" r="1.45"/>
        <circle cx="-26" cy="-8" r="1.1"/><circle cx="-15" cy="-8" r="1.1"/>
      </g>
      <path d="M-39-8h1m13-5h1m17-4h1" stroke="#ffce81" stroke-width="1.5" stroke-linecap="round"/>
    </g>`,
    EVENT_MOTION: `.aft-beam { animation: yacht-sweep 4.4s ease-in-out -1s infinite alternate; }
      .bridge-beam { animation: yacht-sweep 5.6s ease-in-out -2.7s infinite alternate-reverse; }
      .pink-pulse { animation: deck-strobe 1.8s ease-out infinite; }
      .aqua-pulse { animation: deck-strobe 1.8s ease-out -.9s infinite; }`,
    EVENT_KEYFRAMES: `@keyframes yacht-sweep { from { transform: rotate(-23deg); } to { transform: rotate(24deg); } }
    @keyframes deck-strobe { 0%, 32%, 100% { opacity: .36; } 9%, 16% { opacity: 1; } }`
  };
}

function floatplane(arriving: boolean) {
  const x = arriving ? 260 : 620;
  const y = arriving ? 54 : 38;
  return {
    SKY_EVENT: `<g id="floatplane" transform="translate(${x} ${y})"><g class="flyby">
      <path d="m-12 2 3 6m10-7 3 6m-1-7 6 6" fill="none" stroke="{{TRUNK}}" stroke-width="1.15"/>
      <path d="M-17 7h26l4-1q-1 4-12 4h-16Zm17-2h16q-3 3-14 2Z" fill="{{RIDGE_SHADE}}"/>
      <path d="m-24-3 2-7 3-1 4 8 14-.5 6-5 6 1 4 3 6 2 1 2-7 1-24 .5Z" fill="{{SAIL}}" stroke="{{TRUNK}}" stroke-width=".7"/>
      <path d="m-21-3 7 1 31-1-2 2-25 1Z" fill="{{FLOWER}}"/>
      <path d="m1-4 4-3 4 .5 3 2.5Z" fill="{{DEEP}}"/>
      <path d="m-6-2-11 8 7-.5L4-3Zm4-5-7-4h5l9 4Z" fill="{{RIDGE_SHADE}}"/>
      <path d="m17-8 1 12" stroke="{{LIGHT}}" stroke-width="1.5" opacity=".88"/>
      <circle cx="17.4" cy="-2" r="1.5" fill="{{TRUNK}}"/><circle cx="-16.5" cy="5.7" r=".9" fill="{{FLOWER}}"/>
    </g></g>`,
    EVENT_MOTION: ".flyby { animation: plane-passage 27s linear -12s infinite; }",
    EVENT_KEYFRAMES: `@keyframes plane-passage {
      0% { transform: translate(-180px,8px); opacity: 0; } 5%, 95% { opacity: 1; }
      100% { transform: translate(180px,-8px); opacity: 0; }
    }`
  };
}

function shootingStar() {
  return {
    SKY_EVENT: `<g id="shooting-star" transform="translate(567 29)"><g class="meteor">
      <path d="M-64-22Q-34-13 0-2l2 3q-30-9-66-23Z" fill="{{LIGHT}}" opacity=".38"/>
      <path d="M-39-14-1-2 2 0-2 .3Z" fill="{{LIGHT}}"/>
      <path d="m0-3 .9 2.2L4 0 1 1 0 3l-.8-2.3L-4 0l3-1Z" fill="#fff6dd"/>
    </g></g>`,
    EVENT_MOTION: ".meteor { animation: meteor-trail 19s linear -.56s infinite; }",
    EVENT_KEYFRAMES: `@keyframes meteor-trail {
      0% { transform: translate(-75px,-26px); opacity: 0; } 2%, 5% { opacity: 1; }
      7%, 100% { transform: translate(60px,21px); opacity: 0; }
    }`
  };
}

function dolphins() {
  return {
    WATER_EVENT: `<defs><g id="dolphin">
      <path d="M-20 6q4-1 7-5 3-9 13-10l3-6q3 3 3 7 7 0 12 7l5 2q1 2-2 2l-6-1q-4-4-9-5L2 3q-3-1-2-6-7 1-12 7-2 3-3 5-3 0-2-3-3 2-7 1Z" fill="{{GROVE}}"/>
      <path d="M-12 3Q0-13 13-5 4-7-1-4l-4 2Z" fill="{{FOAM}}" opacity=".74"/>
      <circle cx="13.3" cy="-2.6" r=".74" fill="{{TRUNK}}"/>
    </g></defs>
    <g id="dolphins" transform="translate(543 173)">
      <g class="dolphin-leap"><use xlink:href="#dolphin"/></g>
      <g transform="translate(39 5) scale(.72)"><g class="dolphin-leap calf"><use xlink:href="#dolphin"/></g></g>
      <path d="M-33 8q7-3 16 0m26-1 12-1m5 8q8-3 18-1m10-4 7-1" fill="none" stroke="{{FOAM}}" stroke-linecap="round" stroke-width="1.5"/>
    </g>`,
    EVENT_MOTION: ".dolphin-leap { animation: breach 6.5s ease-in-out -2.2s infinite; } .calf { animation-delay: -1.6s; }",
    EVENT_KEYFRAMES: `@keyframes breach {
      0%, 66%, 100% { transform: translate(9px,8px); opacity: 0; }
      8% { transform: translate(-9px,5px) rotate(-12deg); opacity: .5; }
      32% { transform: translate(0,-3px); opacity: 1; }
      54% { transform: translate(7px,2px) rotate(10deg); opacity: .9; }
    }`
  };
}

function glowingSurf() {
  const crests = "M128 174q23 7 53 11m18 2q15 3 28 4m6-1 20 2m18 1q20 2 33 2m29 1q26 1 41 1m58 5 17 1m24 3q17 4 36 6m7 0 33 3m27 1 24 4m12 2 19 4m23 2 27 6";
  return {
    SHORE_EVENT: `<g id="glowing-surf" class="sea-glow" fill="none" stroke-linecap="round">
      <path d="${crests}" stroke="#249ed1" stroke-width="8" opacity=".19"/>
      <path d="${crests}" stroke="#41cddd" stroke-width="3.5" opacity=".5"/>
      <path d="${crests}" stroke="#adffed" stroke-width="1.35" stroke-dasharray="8 1 2 1 15 4 .2 3"/>
      <path d="M162 178q11 3 28 5m37 3q12 2 26 2m37 2 29 1m152 7q10 4 28 5m20 2 16 1m72 12 18 4" stroke="#8bf7ef" stroke-width="1.6" stroke-dasharray=".3 3 .5 5 2 8 .4 4"/>
      <path d="M190 187q9 3 31 5m38 2 28 3m67-1 40 3m98 8 21 5m78 10 31 5" stroke="#a7ffdf" stroke-width="1.2" stroke-dasharray="1 2 .5 8 1 5"/>
    </g>`,
    EVENT_MOTION: ".sea-glow { animation: sea-sparkle 4.3s ease-in-out infinite alternate; }",
    EVENT_KEYFRAMES: "@keyframes sea-sparkle { to { opacity: .42; transform: translate(-3px,1px); } }"
  };
}

export function eventArtwork(stage: string | null, phase: string) {
  switch (stage) {
    case null: return {};
    case "ferry-arriving": return ferry(true);
    case "ferry-departing": return ferry(false);
    case "ghost-ship-lantern": return ghostShip(false);
    case "ghost-pirate-ship": return ghostShip(true);
    case "flying-fish": return flyingFish();
    case "falling-coconut": return coconut(true);
    case "fallen-coconut": return coconut(false);
    case "whale": return whale();
    case "party-yacht": return partyYacht();
    case "plane-arriving": return floatplane(true);
    case "plane-departing": return floatplane(false);
    case "shooting-star": return shootingStar();
    case "dolphins": return dolphins();
    case "glowing-surf": return glowingSurf();
    case "rain": return rainArtwork(false);
    case "storm": return rainArtwork(true);
    case "rainbow": return rainbowArtwork(phase);
    case "sandbar": return sandbar(false);
    case "split-sandbar": return sandbar(true);
    case "kitesurfer": return kitesurfer();
    case "manta-ray": return mantaRay();
    case "bottle-afloat": return bottle(false);
    case "bottle-ashore": return bottle(true);
    case "bonfire":
    case "embers":
    case "crab":
    case "fresh-footprints":
    case "fading-footprints":
    case "sandcastle":
    case "eroded-sandcastle": return shoreArtwork(stage);
    default: throw new Error(`Unknown beach event stage: ${stage}`);
  }
}
