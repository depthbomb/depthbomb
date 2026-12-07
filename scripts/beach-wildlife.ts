export function flyingFish() {
  const school = [[418, 171, .92, -1.3], [441, 174, .78, -1], [470, 170, 1, -.7], [489, 173, .78, -.4]];
  const fish = school.map(([x, y, scale, delay]) =>
    `<g transform="translate(${x} ${y}) scale(${scale})" style="--fish-delay:${delay}s">
      <g class="fish-leap"><use xlink:href="#silver-fish" transform="translate(13 -7)"/></g>
      <g transform="translate(32 0)"><path class="fish-splash" d="M-5 0q4-1 10 0m-7-2-1-2m5 2 2-3" fill="none" stroke="{{FOAM}}" stroke-linecap="round"/></g>
    </g>`
  ).join("");
  return {
    WATER_EVENT: `<defs><g id="silver-fish"><path d="M-6 0q5-4 12-1-5 4-11 2l-4 2 1-3-1-2Z" fill="{{FOAM}}" stroke="{{GROVE}}" stroke-width=".7"/>
      <path d="m0 0-3-6 6 5Z" fill="{{SAIL}}" stroke="{{OCEAN}}" stroke-width=".6"/></g></defs><g id="flying-fish">${fish}</g>`,
    EVENT_MOTION: `.fish-leap { animation: fish-skip 6s linear var(--fish-delay) infinite; }
      .fish-splash { animation: fish-spray 6s ease-out var(--fish-delay) infinite; }`,
    EVENT_KEYFRAMES: `@keyframes fish-skip {
      0%, 5% { transform: translate(-12px,8px) rotate(-14deg); opacity: 0; }
      8% { opacity: 1; } 16% { transform: translate(0,-1px); opacity: 1; }
      26% { transform: translate(17px,0) rotate(20deg); opacity: 1; }
      32%, 100% { transform: translate(19px,5px) rotate(20deg); opacity: 0; }
    }
    @keyframes fish-spray { 0%, 29%, 56%, 100% { opacity: 0; } 34% { opacity: 1; } 49% { transform: scale(1.35,.8); opacity: .3; } }`
  };
}

export function whale() {
  return {
    WATER_EVENT: `<g id="whale" transform="translate(272 154)">
      <path d="M-24 1q12-2 21 0m8-.2 16 .4m-27 2 12 .2" fill="none" stroke="{{FOAM}}" stroke-width="1" opacity=".75"/>
      <g class="whale-spout" opacity="0">
        <path d="M-4 0q2-7-1-13-2-4-5-5m6 15q2-11 7-16m-7 12q-2-6-6-8" fill="none" stroke="{{FOAM}}" stroke-width="1.7" stroke-linecap="round"/>
        <path d="m-11-19-1-1m9 2 .5-2m6-1 1-1" stroke="{{CLOUD_LIGHT}}" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M-17 0q6-5 14-3l9 3Z" fill="{{RIDGE_SHADE}}"/>
      </g>
      <g class="whale-flukes">
        <path d="M-14-11q7 .4 13 5 4-6 14-8-3 8-8 9L2-3 1 0h-3l-1-4q-7 0-11-7Z" fill="{{GROVE}}" stroke="{{RIDGE_LIGHT}}" stroke-width=".8"/>
        <path d="M-11-9q5 1 8 4m5-.6q3-4 8-5.6" fill="none" stroke="{{FOAM}}" stroke-width=".8" opacity=".8"/>
      </g></g>`,
    EVENT_MOTION: `.whale-spout { animation: whale-breathe 13s ease-out infinite; } .whale-flukes { animation: whale-dive 13s ease-in-out infinite; }`,
    EVENT_KEYFRAMES: `@keyframes whale-breathe { 0%, 5%, 31%, 100% { transform: scale(1,.25); opacity: 0; } 12%, 18% { transform: scale(1,1); opacity: .95; } 28% { transform: translate(2px,-1px); opacity: .12; } }
    @keyframes whale-dive { 0%, 34%, 68%, 100% { transform: translateY(4px) scale(1,.35); opacity: 0; } 43%, 53% { transform: translateY(0) scale(1,1); opacity: 1; } 62% { transform: translateY(2px) scale(1,.58); opacity: .5; } }`
  };
}

export function coconut(falling: boolean) {
  return {
    PALM_EVENT: `<g id="${falling ? "falling-coconut" : "fallen-coconut"}" transform="translate(105 194)">
      <ellipse class="nut-shadow" cy="3.7" rx="6.7" ry="1.5" fill="{{TRUNK}}" opacity=".3"/>
      <g class="coconut"${falling ? ' transform="translate(-9 -70) rotate(30)"' : ""}><path d="M-5 1q-1-4 3-6 4-2 7 2 2 4-2 7-4 2-8-3Z" fill="{{BARK_LIGHT}}" stroke="{{TRUNK}}" stroke-width="1.1"/>
      <path d="M-3 0q.5-4 4-4m-3 7q2-1 3-5" fill="none" stroke="{{WET_SAND}}" stroke-width=".75" opacity=".78"/>
      <path d="m2 2 .7-.5m.5 1.4 .6-.5" stroke="{{TRUNK}}" stroke-width="1.2" stroke-linecap="round"/></g></g>`,
    EVENT_MOTION: falling ? ".coconut { animation: coconut-drop 3.8s linear both; } .nut-shadow { animation: coconut-shadow 3.8s linear both; }" : "",
    EVENT_KEYFRAMES: falling ? `@keyframes coconut-drop {
      0%, 42% { transform: translate(-12px,-155px) rotate(-10deg); } 51% { transform: translate(-10px,-155px) rotate(7deg); }
      59% { transform: translate(-11px,-146px) rotate(-8deg); } 68% { transform: translate(-9px,-110px) rotate(-21deg); }
      80% { transform: translate(-6px,0) rotate(-38deg); } 86% { transform: translate(-3px,-7px) rotate(-23deg); }
      92% { transform: translate(-1px,0) rotate(-8deg); } 100% { transform: rotate(0); }
    }
    @keyframes coconut-shadow { 0%, 59% { opacity: .04; } 80%, 100% { opacity: .3; } 86% { opacity: .18; } }` : ""
  };
}
