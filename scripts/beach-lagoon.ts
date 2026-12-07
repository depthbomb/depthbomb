export function sandbar(split: boolean) {
  const sand = split
    ? "M493 178q23-14 64-16 13 0 19 3-14 5-28 5-31 0-55 8ZM616 166q20-1 39 3 24 5 49 3-18 7-45 2-25-7-43-8Z"
    : "M481 181q30-20 75-22 36-3 77 6 44 10 83 3-29 15-72 6-48-13-87-11-43 1-76 18Z";
  return {
    WATER_EVENT: `<g id="sandbar">
      <path d="${sand}" fill="{{FOAM}}" stroke="{{SHALLOWS}}" stroke-width="3.5"/>
      <path d="${sand}" transform="translate(0 -1.4)" fill="{{WET_SAND}}"/>
      <path d="${sand}" transform="translate(0 -2.1)" fill="{{SAND}}"/>
      <path d="M501 177q16-9 35-11m116 7 17 3" fill="none" stroke="{{FOAM}}" stroke-width=".9" opacity=".85"/>
    </g>`
  };
}

export function bottle(ashore: boolean) {
  const glass = `<g transform="rotate(${ashore ? -76 : -62})">
    <path d="M-2-10h4v5q0 2 3 3v12q0 2-2 2h-6q-2 0-2-2V-2q3-1 3-3Z" fill="#518873" stroke="{{TRUNK}}" stroke-width="1.1"/>
    <rect x="-2.1" y="-12" width="4.2" height="3" rx=".7" fill="{{BARK_LIGHT}}"/>
    <path d="M-2-1 2-2 3 8-.8 9Z" fill="{{SAIL}}"/><path d="m1-1 .8 8" stroke="{{WET_SAND}}" stroke-width=".8"/>
    <path d="M-3 0v7m1-16h4" stroke="{{FOAM}}" stroke-width="1.15" fill="none" opacity=".86"/>
  </g>`;
  if (ashore) {
    return {
      SHORE_EVENT: `<g id="message-bottle" transform="translate(354 208)">
        <ellipse cx="1" cy="3.6" rx="14" ry="2.3" fill="{{TRUNK}}" opacity=".22"/>${glass}
        <path d="m-5 4 8 .3m4-1 4-.3" stroke="{{SAND}}" stroke-width="1.2"/></g>`
    };
  }

  return {
    WATER_EVENT: `<g id="message-bottle" transform="translate(375 188)"><g class="bottle-bob">${glass}</g>
      <path d="M-15 4q8-1 12 .1m6 .4 11-.7" fill="none" stroke="{{FOAM}}" stroke-width="1.4"/></g>`,
    EVENT_MOTION: ".bottle-bob { animation: bottle-bob 3.4s ease-in-out infinite alternate; }",
    EVENT_KEYFRAMES: "@keyframes bottle-bob { from { transform: translateY(-1px) rotate(-5deg); } to { transform: translateY(1px) rotate(5deg); } }"
  };
}

export function kitesurfer() {
  return {
    WATER_EVENT: `<g transform="translate(363 167)"><g id="kitesurfer" class="kite-run">
      <path d="M-82 10q21 2 37-5Q-22-5-2 1q-17-1-38 8-17 7-42 1Z" fill="{{FOAM}}" opacity=".85"/>
      <path d="M-55 10q24-3 34-8m-6 5 15-4" fill="none" stroke="{{SHALLOWS}}" stroke-width="1.4"/>
      <g transform="translate(2 -13)"><g class="kite-bank">
        <path d="M0 0-49-70M0 0-23-80" fill="none" stroke="{{TRUNK}}" stroke-width=".7" opacity=".82"/>
        <path d="M-53-67q-2-20 16-26 14-5 22 7-16-7-38 19Z" fill="{{FLOWER}}" stroke="{{TRUNK}}" stroke-width="1.1"/>
        <path d="M-49-75q3-12 14-15l4 3q-10 3-18 12Z" fill="{{SAIL}}"/>
        <path d="m-51-68 2-6m31-10-5 5" stroke="{{TRUNK}}" stroke-width="1"/>
      </g></g>
      <path d="M-10 1q12 1 20-3-3 5-16 5Z" fill="{{FLOWER}}"/>
      <path d="m-5 0 3-5-3-5 2-3 4 3 3-3m-6 7 5 2 2 3" fill="none" stroke="{{TRUNK}}" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="-4.7" cy="-15" r="2" fill="{{TRUNK}}"/>
    </g></g>`,
    EVENT_MOTION: ".kite-run { animation: carve 9s ease-in-out infinite alternate; } .kite-bank { animation: bank 4.5s ease-in-out infinite alternate; }",
    EVENT_KEYFRAMES: "@keyframes carve { from { transform: translate(-18px,1px); } to { transform: translate(19px,-1px); } } @keyframes bank { from { transform: rotate(-5deg); } to { transform: rotate(6deg); } }"
  };
}

export function mantaRay() {
  return {
    SUBMERGED_EVENT: `<g transform="translate(616 185) rotate(-8)"><g id="manta-ray" class="ray-glide" opacity=".76">
      <path d="M-5 3q-12 4-24 4-7 0-16 3 5-4 16-5l21-5Z" fill="{{DEEP}}"/>
      <path d="M-11 1q7-4 7-10 0-7-5-15 13 4 20 15l6 4 4-3q2 3-1 6l-1 2-4 2 2 3q-4 0-6-2Q0 17-16 21q8-10 8-15Z" fill="{{GROVE}}"/>
      <path d="M-5-20Q6-14 11-5 3-12-2-12Zm-7 37q10-8 17-10-5 6-17 10Z" fill="{{OCEAN}}"/>
      <path d="M6-3q4 1 6 5" fill="none" stroke="{{SHALLOWS}}" stroke-width="1.2"/>
    </g></g>`,
    EVENT_MOTION: ".ray-glide { animation: ray-glide 12s ease-in-out infinite alternate; }",
    EVENT_KEYFRAMES: "@keyframes ray-glide { from { transform: translate(-21px,2px) rotate(-4deg); } to { transform: translate(22px,-2px) rotate(4deg); } }"
  };
}
