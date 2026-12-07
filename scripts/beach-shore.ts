function crab() {
  return {
    SHORE_EVENT: `<g id="crab" transform="translate(292 213)">
      <g class="scuttle">
        <ellipse cy="3.7" rx="12" ry="2.2" fill="{{TRUNK}}" opacity=".23"/>
        <path d="m-6-1-6-2-5 3m10 1-5 1-3 4m10-3-3 3-3 1M6-1l6-2 5 3M7 1l5 1 3 4M5 3l3 3 3 1" stroke="{{FLOWER}}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
        <path d="M-7 0q-4-1-6-5-5-1-5-6l4 2 1-4q5 5 2 8l6 4Zm14-1 5-4q-2-4 2-8l1 4 4-2q0 6-5 7l-6 5Z" fill="{{FLOWER}}"/>
        <path d="M-9-1q0-5 5-5h8q6 0 6 5L6 3Q1 5-5 3Z" fill="{{PUMPKIN}}" stroke="{{FLOWER}}" stroke-width="1"/>
        <path d="m-4-5-1-3m9 3 1-3" stroke="{{TRUNK}}" stroke-width="1.3"/>
        <path d="M-6-8h2m8 0h2" stroke="{{LIGHT}}" stroke-width="1.4" stroke-linecap="round"/>
      </g></g>`,
    EVENT_MOTION: ".scuttle { animation: crab-walk 9s ease-in-out infinite alternate; }",
    EVENT_KEYFRAMES: "@keyframes crab-walk { 0%, 23% { transform: translateX(-9px); } 48%, 64% { transform: translateX(6px); } 100% { transform: translateX(15px); } }"
  };
}

function footprints(fading: boolean) {
  const steps = [[215,204],[235,201],[255,209],[276,204],[297,212],[318,207],[339,215],[360,209],[381,218],[403,214]];
  const prints = steps.map(([x, y], i) => {
    if (fading && i % 4 === 1) {
      return "";
    }

    const side = i % 2 === 0 ? 1 : -1;
    const opacity = fading && i % 2 ? .36 : 1;
    return `<use xlink:href="#bare-foot" transform="translate(${x} ${y}) rotate(${91 + i % 3 * 3}) scale(${side} 1)" opacity="${opacity}"/>`;
  }).join("");
  return {
    SHORE_EVENT: `<defs><g id="bare-foot">
        <path d="M-1 4q-1.8-1.2.1-3.2.9-1-.5-2.4-1.5-1.8.3-3.1 1.6-1 2.7.7 1.1 2-1 4.8-.5.9.3 2.1Q1.5 5-1 4Z"/>
        <circle cx="1.8" cy="-5.6" r=".85"/><circle cx="0" cy="-5.7" r=".65"/><circle cx="-1.4" cy="-5" r=".5"/>
      </g></defs>
      <g id="footprints" fill="{{TRUNK}}" opacity="${fading ? ".20" : ".47"}">${prints}</g>`
  };
}

function sandcastle(eroded: boolean) {
  const walls = eroded ? `
    <path d="M-24 0q3-6 8-6l3-7 4 2 2-5 4 3-1 7 4 2 5-2 5 3h6q5 0 9 4Z" fill="{{WET_SAND}}" stroke="{{BARK_LIGHT}}" stroke-width=".8"/>
    <path d="m-12-10 3 2 3-2-1 6-6 3Zm8 6 8 2-5 2Z" fill="{{SAND}}"/>
    <path d="m9-3 11-6" stroke="{{BARK_LIGHT}}" stroke-width="1"/><path d="m19-9 6-2-3 4Z" fill="{{LEAF_LIGHT}}"/>
    <path d="M-28 0q9-4 15-2t13 2q8-3 17 0t16-1" fill="none" stroke="{{FOAM}}" stroke-width="1.5" opacity=".78"/>` : `
    <path d="m-24 0 2-16h-1v-5h3v2h3v-2h3v2h3v-2h2v5h-1l1 5h16l1-6H8v-6h3v2h3v-2h3v2h3v-2h2v6h-1l3 17Z" fill="{{SAND}}" stroke="{{BARK_LIGHT}}" stroke-width="1"/>
    <path d="M-22-15h12m19-2h12M-11-8H9" stroke="{{WET_SAND}}" stroke-width="2"/>
    <path d="m-17-16 5 .4 1 15h-6Zm31-1 6-.5 2 16.5h-7Z" fill="{{WET_SAND}}"/>
    <path d="M-6-12v-12h-1v-5h3v2h3v-2h3v2h3v-2h3v5H7v12Z" fill="{{SAND}}" stroke="{{BARK_LIGHT}}" stroke-width=".9"/>
    <path d="m1-24 5 .3v11H1Z" fill="{{WET_SAND}}"/><path d="M-3 0v-3q0-6 4-6t4 6v3Z" fill="{{BARK_LIGHT}}"/>
    <path d="M1-29v-9" stroke="{{TRUNK}}" stroke-width="1"/><path d="M1-38q4-2 10 0l-10 4Z" fill="{{LEAF_LIGHT}}"/>`;
  return {
    SHORE_EVENT: `<g id="sandcastle" transform="translate(246 200)">
      <ellipse cy="1" rx="29" ry="3" fill="{{TRUNK}}" opacity=".19"/>${walls}</g>`
  };
}

function bonfire(embers: boolean) {
  const flames = `<g class="fire-flame">
    <path d="M-10 0q-4-7 1-16 0 5 4 5-2-8 5-17 0 8 4 13l3-6q1 7 4 11 3 8-5 11Z" fill="#ef7836"/>
    <path d="M-6 0q-2-4 1-11 1 5 3 4 3-3 2-10 8 11 6 15L2 1Z" fill="#ffc260"/>
    <path d="M-2 0q0-2 3-6 2 4 1 6Z" fill="#fff0aa"/></g>
    <g class="fire-sparks" fill="#ffc26b"><circle cx="5" cy="-28" r=".95"/><circle cx="2" cy="-33" r=".7"/><circle cx="8" cy="-37" r=".55"/></g>`;

  return {
    SHORE_EVENT: `<defs>
      <radialGradient id="fire-pool"><stop stop-color="#ffab51" stop-opacity=".92"/><stop offset=".44" stop-color="#ff9d49" stop-opacity=".54"/><stop offset="1" stop-color="#e87842" stop-opacity="0"/></radialGradient>
      <radialGradient id="fire-bark" gradientUnits="userSpaceOnUse" cx="-25" cy="167" r="76"><stop stop-color="#ffb767" stop-opacity=".9"/><stop offset="1" stop-color="#f19852" stop-opacity="0"/></radialGradient>
      </defs><g id="${embers ? "embers" : "bonfire"}" transform="translate(107 194)">
      <ellipse class="fire-glow" rx="${embers ? 24 : 56}" ry="${embers ? 4 : 10}" fill="url(#fire-pool)"/>
      <ellipse rx="15" ry="3.3" fill="{{TRUNK}}" opacity=".8"/>
      <path d="m-14-3 26 4m-23 1 22-6" fill="none" stroke="{{TRUNK}}" stroke-width="4.4" stroke-linecap="round"/>
      <path d="m-13-4 8 1m3 1 11 2m-16 1 7-2" fill="none" stroke="${embers ? "#a5634d" : "#c47c54"}" stroke-width="1.2"/>
      <path class="fire-glow" d="m-7 0 3-.5m1 1 4-.7m2-.8 3-.5m-4 2.4 2-.4" stroke="#ff9f52" stroke-width="1.6" stroke-linecap="round"/>
      ${embers ? "" : flames}</g>`,
    TRUNK_LIGHT: `<g opacity="${embers ? ".24" : ".87"}"><use class="fire-glow" xlink:href="#palm-trunk" fill="url(#fire-bark)"/></g>`,
    EVENT_MOTION: `.fire-glow { animation: firelight 2.2s ease-in-out infinite alternate; }
      ${embers ? "" : ".fire-flame { animation: flame 1.1s ease-in-out infinite alternate; } .fire-sparks { animation: sparks 3.7s ease-out infinite; }"}`,
    EVENT_KEYFRAMES: `@keyframes firelight { from { opacity: .66; } to { opacity: 1; } }
      ${embers ? "" : "@keyframes flame { from { transform: skewX(-5deg) scaleY(.88); } to { transform: skewX(6deg) scaleY(1.06); } } @keyframes sparks { 0% { transform: translate(0,4px); opacity: 0; } 30% { opacity: .9; } 100% { transform: translate(7px,-6px); opacity: 0; } }"}`
  };
}

export function shoreArtwork(stage: string) {
  switch (stage) {
    case "bonfire": return bonfire(false);
    case "embers": return bonfire(true);
    case "crab": return crab();
    case "fresh-footprints": return footprints(false);
    case "fading-footprints": return footprints(true);
    case "sandcastle": return sandcastle(false);
    case "eroded-sandcastle": return sandcastle(true);
    default: throw new Error(`Unknown shore event: ${stage}`);
  }
}
