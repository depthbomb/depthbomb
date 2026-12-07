import { hasDarkSky, scatteredShells } from "./beach-calendar.ts";

function halloween(dark: boolean) {
  const face = dark ? "#ffd378" : "#56301e";
  const defs = `<g id="pumpkin">
      <path d="M-2-13q-2-9 5-12l2 3q-6 3-4 9Z" fill="{{GROVE}}"/>
      <path d="M0-14c-12-8-22 2-19 15 2 10 10 13 19 10 12 4 20-5 19-15-1-9-8-14-19-10Z" fill="{{PUMPKIN}}"/>
      <path d="M-8-13q-9 10-3 21m17-21q8 9 4 19" fill="none" stroke="#773c28" opacity=".65" stroke-width="1.4"/>
      <path d="m-12-2 5-6 3 7Zm15 1 4-7 5 6ZM-10 3l6 2 2-1 1 3 3-2 2 1 6-3q-6 13-20 0Z" fill="${face}"/>
    </g>`;
  const shore = `<g><ellipse cx="159" cy="212" rx="33" ry="4" fill="{{TRUNK}}" opacity=".26"/>
    <g transform="translate(146 199) rotate(-6) scale(.96)"><use xlink:href="#pumpkin"/>
      <g id="witch-hat" transform="translate(0 -12) rotate(-6)">
        <path d="M-22 1q7-4 12-5l8-20 9-5 9 5-10 1-1 5L12-4q6 0 10 3-9 7-25 5Q-16 4-22 1Z" fill="{{TRUNK}}" stroke="${dark ? "#716780" : "#66566d"}" stroke-width="1"/>
        <path d="m-10-4 2-4q9 2 17-.3l2 4q-12 3-21 .3Z" fill="#815575"/>
        <path d="m-3-7 5-.3.5 3.1-5 .4Z" fill="none" stroke="${dark ? "#e1b777" : "#ca994e"}" stroke-width="1.3"/>
      </g></g>
    <use xlink:href="#pumpkin" transform="translate(171 206) rotate(7) scale(.66)"/></g>`;
  return { defs, shore };
}

function christmas(dark: boolean) {
  const defs = `<g id="parcel">
      <path d="m-10-9 11-4 11 4-10 4Z" fill="{{SAIL}}"/>
      <path d="m-10-9 12 4v14l-12-5Z" fill="{{PUMPKIN}}"/><path d="m2-5 10-4V5L2 9Z" fill="{{FLOWER}}"/>
      <path d="m-6-10 12 4v13l3-1V-7l-12-4Zm0 3v13l3 1V-6l11-4-3-1Z" fill="{{LIGHT}}"/>
      <path d="M0-11q-11-6-8-9 4-2 9 8 3-11 8-10 4 4-8 11Z" fill="none" stroke="{{LIGHT}}" stroke-width="1.8"/>
    </g>`;
  const colors = dark ? ["#ffbd75", "#ff7e75", "#8ae4bd"] : ["#e9a853", "#c3574f", "#5b9d80"];
  function bulbs(points: [number, number][], tilt: number) {
    return points.map(([x, y], i) =>
      `<g transform="translate(${x} ${y}) rotate(${tilt})" fill="${colors[i % colors.length]}"><path d="M0 0v1.5" stroke="{{TRUNK}}" stroke-width="1.3"/><circle cy="3" r="4.4" opacity="${dark ? ".23" : ".06"}"/><ellipse cy="3" rx="1.7" ry="2.4"/></g>`
    ).join("");
  }

  const trunk = `<g id="trunk-lights"><path d="M0 0Q4 7-5 12T-8 24Q-5 30-14 36T-18 48Q-13 55-23 61T-27 73Q-22 80-33 86T-36 96" fill="none" stroke="{{TRUNK}}" stroke-width="1.1"/>
    ${bulbs([[-5,12],[-8,24],[-14,36],[-18,48],[-23,61],[-27,73],[-33,86],[-36,96]], 0)}</g>`;
  // The wire is tied to the frond rib at each join, with slack between the ties.
  const frond = `<g id="frond-lights" transform="{{DROOPING_FROND}}"><path d="M0 1Q14 5 27-14Q41-5 57-12Q73 8 87 5Q94 16 99 16" fill="none" stroke="{{TRUNK}}" stroke-width="1.2"/>
    ${bulbs([[13.8,-.8],[27,-14],[41.5,-9],[57,-12],[72.5,2.3],[87,5],[93.5,13.3],[99,16]], -42)}</g>`;
  const shore = `<ellipse cx="155" cy="213" rx="32" ry="3" fill="{{TRUNK}}" opacity=".24"/>
    <use xlink:href="#parcel" transform="translate(144 202) scale(1.13)"/>
    <use xlink:href="#parcel" transform="translate(168 207) scale(.78)"/>`;
  return { defs, shore, trunk, frond };
}

function newYear(dark: boolean) {
  const defs = `<g id="burst" fill="none" stroke="currentColor" stroke-linecap="round">
    <path d="M0-8v-13m5 15 9-12m-7 16 14-6M9 2l12 3M5 7l9 11M0 9v8m-5-10-7 10m4-14-13 5m13-11-11-5m14 2-8-12" stroke-width="1.6"/>
    <path d="m0-26 0-2m18 7 1-2m7 14 2-1m-2 16 2 1M-24-10l-2-1m7 26-2 2" stroke-width="2"/>
    </g>`;
  const shore = `<path d="m122 205 8-48m56 54 7-41" fill="none" stroke="{{BARK_LIGHT}}" stroke-width="2.1"/>
    <path d="M130 158q30 24 63 12" fill="none" stroke="{{TRUNK}}" stroke-width="1.1"/>
    <path d="m132 160 8 4-6 8Z" fill="{{FLOWER}}"/><path d="m143 166 9 3-7 8Z" fill="{{SAIL}}"/>
    <path d="m156 170 9 1-5 9Z" fill="{{PUMPKIN}}"/><path d="m169 172 9 0-4 9Z" fill="{{FOAM}}"/>
    <path d="m182 172 9-2-2 9Z" fill="{{FLOWER}}"/>`;
  if (!dark) {
    return { shore };
  }

  const shells = [
    [254, 48, 1.14, 12, "#ffbd7f", -2],
    [296, 70, .72, -13, "#ff8b9c", -5],
    [668, 46, .82, -8, "#9de6d5", -8]
  ];
  const sky = shells.map(([x, y, size, angle, color, delay]) =>
    `<g transform="translate(${x} ${y}) scale(${size})" color="${color}" style="--shell-delay:${delay}s">
      <g class="firework-launch" opacity="0"><path d="M0 1q-1 4 1 10" fill="none" stroke="currentColor" stroke-width="1.3"/><circle r="1.6" fill="currentColor"/></g>
      <g class="firework-bloom"><use xlink:href="#burst" transform="rotate(${angle})"/></g></g>`
  ).join("");
  const motion = `.firework-launch { animation: shell-rise 9s ease-out var(--shell-delay) infinite; }
      .firework-bloom { animation: shell-burst 9s ease-out var(--shell-delay) infinite; }`;
  const keyframes = `@keyframes shell-rise {
      0% { transform: translate(-5px,66px); opacity: 0; } 3% { opacity: .85; }
      15% { transform: translate(0,0); opacity: .9; } 16%, 100% { opacity: 0; }
    }
    @keyframes shell-burst {
      0%, 15% { transform: scale(.12); opacity: 0; }
      18% { transform: scale(.38); opacity: 1; }
      29% { transform: translateY(1px) scale(.97); opacity: .86; }
      46%, 100% { transform: translateY(8px) scale(1.13); opacity: 0; }
    }`;
  return { defs, sky, shore, motion, keyframes };
}

function lunarLanterns(dark: boolean) {
  const paper = dark ? "#ef6544" : "#ba4239";
  const rim = dark ? "#ffd17c" : "#d3984e";
  const lanterns = [[146, 148, .9], [172, 152, 1], [200, 151, .93]];
  const bodies = lanterns.map(([x, y, scale], i) =>
    `<g transform="translate(${x} ${y}) scale(${scale})">
      <path d="M0 0v5" stroke="{{TRUNK}}" stroke-width="1"/>
      ${dark ? '<ellipse cy="14" rx="18" ry="16" fill="url(#lantern-glow)" opacity=".64"/>' : ""}
      <ellipse cy="13" rx="9.6" ry="8.3" fill="${paper}" stroke="#813b38" stroke-width="1"/>
      <path d="M-3 5q-7 8 0 16m6-16q7 8 0 16" fill="none" stroke="${rim}" opacity=".65"/>
      <path d="M-4.6 5h9.2m-9.2 16h9.2" stroke="${rim}" stroke-width="2" stroke-linecap="round"/>
      <g transform="translate(0 22)"><g class="lantern-tassel" style="--tassel-delay:${-1.5 + i * .25}s">
        <path d="M0 0v3m-1.3 0-1 5m2.4-5 .4 6m.5-6 1.6 4.5" stroke="${rim}" stroke-linecap="round" stroke-width="1.1"/>
      </g></g></g>`
  ).join("");
  const defs = dark ? `<radialGradient id="lantern-glow"><stop stop-color="#ffbc68" stop-opacity=".72"/><stop offset=".5" stop-color="#ff9a4b" stop-opacity=".38"/><stop offset="1" stop-color="#f88649" stop-opacity="0"/></radialGradient>` : "";
  const shore = `<g id="lunar-lanterns">
    ${dark ? '<ellipse cx="172" cy="202" rx="55" ry="7" fill="url(#lantern-glow)"/>' : ""}
    <path d="m133 199-7-60-3-5m3 6 3-5m86 72 7-61 2-7m-2 8-3-5" stroke="{{BARK_LIGHT}}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M126 140q43 21 96 7" fill="none" stroke="{{TRUNK}}" stroke-width="1.2"/>${bodies}</g>`;
  return {
    defs,
    shore,
    motion: ".lantern-tassel { animation: tassel-sway {{WIND_PERIOD}}s ease-in-out var(--tassel-delay) infinite alternate; }",
    keyframes: "@keyframes tassel-sway { from { transform: rotate(5deg); } to { transform: rotate(-12deg); } }"
  };
}

function shellHeart(phase: string) {
  const washed = scatteredShells(phase);
  const displaced = [[3,-6],[12,-8],[7,-4],[18,-7],[12,-4],[19,-3],[6,-2]];
  const shells = Array.from({ length: 28 }, (_, i) => {
    const t = 2 * Math.PI * i / 28;
    const [dx, dy] = washed && i >= 2 && i <= 8 ? displaced[i - 2] : [0, 0];
    const x = 30 * Math.sin(t) ** 3 + dx;
    const y = -.91 * (13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t)) + dy;
    const color = ["{{SAIL}}", "{{FOAM}}", "{{SAND}}"][i % 3];
    return `<use xlink:href="#scallop" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(i * 41 + dx * 5) % 90 - 45})" fill="${color}"/>`;
  }).join("");
  return {
    defs: `<g id="scallop"><path d="M-.8 1.6-2.6-.8q-.4-1.1.8-1.2.2-1.2 1.3-.9 1.2-.9 1.7.2 1.3-.2 1.4 1L.8 1.6Z" stroke="{{BARK_LIGHT}}" stroke-width=".65"/>
      <path d="M0 1-.9-1.6M.1 1l1.3-2.1" fill="none" stroke="{{WET_SAND}}" stroke-width=".5"/></g>`,
    shore: `<g id="shell-heart" transform="translate(418 218) rotate(-4)">${shells}</g>`
  };
}

export function holidayDetails(holiday: string, phase: string): Partial<Record<"defs" | "shore" | "frond" | "sky" | "trunk" | "keyframes" | "motion", string>> {
  const dark = hasDarkSky(phase);
  switch (holiday) {
    case "halloween": return halloween(dark);
    case "christmas": return christmas(dark);
    case "new-year": return newYear(dark);
    case "lunar-new-year": return lunarLanterns(dark);
    case "valentine": return shellHeart(phase);
    case "lunar-valentine": {
      const lanterns = lunarLanterns(dark);
      const heart = shellHeart(phase);
      return {
        ...lanterns,
        defs: lanterns.defs + heart.defs,
        shore: lanterns.shore + heart.shore
      };
    }
    default: return {};
  }
}
