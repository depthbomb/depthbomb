export function ghostShip(revealed: boolean) {
  const vessel = revealed ? `<g id="ghost-pirate-ship">
    <g fill="#a6d2c5" opacity=".75">
      <path d="M-27-34q7 2 18-1-4 7-2 14l-5-2-2 4-3-3-5 2q3-8-1-14Z"/>
      <path d="M-8-48q9 2 22-1-4 6-1 13l-4-2-3 3-3-2-8 1q2-8-3-12Z"/>
      <path d="M-10-32q12 2 27-2-4 10-1 17l-6-2-4 4-4-4-8 2q2-8-4-15Z"/>
      <path d="m22-28 13 13-14-1q3-6 1-12Z"/>
    </g>
    <g fill="none" stroke="#77b5a4" stroke-linecap="round">
      <path d="m-18-6 0-37M3-6v-55m18 53v-28M-29-35l22-.4m-3-14 26-.5m-27 17 30-2" stroke-width="1.3"/>
      <path d="M-37-8l19-32L3-55l19 22 19 22M3-55-9-7m12-48L19-6" stroke-width=".65" opacity=".8"/>
    </g>
    <path d="M3-60q8-4 18-.5l-5 3 3 2q-8-2-16 .5Z" fill="#263e43" stroke="#83aa9d" stroke-width=".65"/>
    <g fill="#dce9d9"><ellipse cx="10" cy="-58.5" rx="2.3" ry="1.7"/><path d="m7-56 5 1m-4 .5 5-2" stroke="#dce9d9" stroke-width=".7"/></g>
    <path d="M-42-16h12l4 7q28 5 60-2l12-8-7 11-7 6-7 4h-48q-10-2-15-10Z" fill="#253c42" stroke="#87b6a8" stroke-width="1.2"/>
    <path d="M-37-10q32 12 72 4m-75-8 12 .5m-8 4 9 1" fill="none" stroke="#7eb6a2" stroke-width="1.2"/>
    <path d="M-29-8h3m4 2h3m6 1h3m7 1h3m9-1h3m8-1h3" stroke="#adf5b6" stroke-width="1.25" opacity=".8"/>
    <path d="m28-10 24-12" stroke="#99c2b3" stroke-width="1.4"/>
    </g>` : "";
  const bow = revealed ? 44 : 0;
  return {
    WATER_EVENT: `<g transform="translate(${revealed ? 618 : 256} ${revealed ? 155 : 153})"><g class="ghost-passage">
      ${vessel}<g id="ghost-lantern" transform="translate(${bow} ${revealed ? -15 : -7})">
      <circle r="8" fill="#81ffba" opacity=".1"/><circle r="4.4" fill="#a2ffba" opacity=".25"/>
      <path d="M-1.8-2 0-4l1.8 2v3.4H-1.8Z" fill="#d9ffd2" stroke="#80dca6" stroke-width=".8"/></g>
      <path d="m${bow - 4} 4 9 .1m-12 2.2 9 .3m-5 2.1 7-.3" fill="none" stroke="#9eeeb6" stroke-linecap="round" opacity=".55"/>
      </g></g>`,
    EVENT_MOTION: ".ghost-passage { animation: phantom-passage 54s ease-in-out infinite alternate; }",
    EVENT_KEYFRAMES: "@keyframes phantom-passage { from { transform: translate(-25px,1px); opacity: .76; } to { transform: translate(26px,-1px); opacity: .98; } }"
  };
}
