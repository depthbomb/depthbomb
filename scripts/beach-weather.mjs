// Preserve the brightness ordering of the time-of-day palette under cloud cover.
export function overcastColors(colors, storm) {
  const shade = storm ? .58 : .84;
  const saturation = storm ? .32 : .58;
  const tint = [.94, 1.02, 1.09];
  for (const [name, hex] of Object.entries(colors)) {
    const rgb = hex.slice(1).match(/../g).map(channel => Number.parseInt(channel, 16));
    const grey = .21 * rgb[0] + .72 * rgb[1] + .07 * rgb[2];
    const channels = rgb.map((channel, i) => {
      const value = (grey + (channel - grey) * saturation) * shade * tint[i];
      return Math.min(255, Math.round(value)).toString(16).padStart(2, "0");
    });
    colors[name] = `#${channels.join("")}`;
  }
}

export function rainbowArtwork(phase) {
  const morning = ["sunrise", "early-morning", "morning"].includes(phase);
  const bands = ["#ef857e", "#f4ac77", "#f9dc86", "#9ad7ae", "#8fcddd", "#abb2dc", "#c2a4cc"];
  const arc = bands.map((color, i) => {
    const radius = 140 - i * 2.8;
    return `<path d="M${261 - radius} 146a${radius} ${radius * .7} 0 0 1 ${radius * 2} 0" stroke="${color}"/>`;
  }).join("");

  return {
    SKY_DESCRIPTION: "A retreating shower leaves a partial rainbow above the lagoon.",
    SKY_EVENT: `<defs><linearGradient id="rainbow-fade" gradientUnits="userSpaceOnUse" x1="123" y1="0" x2="397" y2="0">
        <stop stop-color="#555"/><stop offset=".23" stop-color="white"/><stop offset=".59" stop-color="#ccc"/><stop offset=".88" stop-color="black"/></linearGradient>
      <mask id="rainbow-mask" maskUnits="userSpaceOnUse" x="96" y="30" width="320" height="116"><rect x="96" y="30" width="320" height="116" fill="url(#rainbow-fade)"/></mask>
      <radialGradient id="retreating-shower"><stop stop-color="{{CLOUD_SHADE}}" stop-opacity=".35"/><stop offset="1" stop-color="{{CLOUD_SHADE}}" stop-opacity="0"/></radialGradient></defs>
      <g id="rainbow" transform="${morning ? "translate(900 0) scale(-1 1)" : "translate(0 0)"}">
        <ellipse cx="170" cy="130" rx="76" ry="24" fill="url(#retreating-shower)"/>
        <g fill="none" stroke-width="3.4" mask="url(#rainbow-mask)" opacity=".69">${arc}</g>
        <path class="last-drops" d="m141 123-1 3m21-13-.8 3m-6 13-1 3m21-11-.7 2m11-13-1 3m11 10-.7 2" stroke="{{FOAM}}" stroke-width="1.1" stroke-linecap="round" opacity=".67"/>
      </g>`,
    EVENT_MOTION: ".last-drops { animation: last-drops 2.7s linear infinite; }",
    EVENT_KEYFRAMES: "@keyframes last-drops { 0%, 100% { opacity: 0; } 25%, 72% { opacity: .67; } 100% { transform: translate(-2px,8px); } }"
  };
}

export function rainArtwork(storm) {
  const shear = storm ? .5 : .16;
  const density = storm ? 104 : 157;
  const drops = storm
    ? "M8 4v13m12 20v12m14-42v8m7 36v16m15-45v12m10 29v12m8-69v17m9 13v7m10 10v14M5 62v7"
    : "M12 8v6m24 24v8m27-31v9m21 35v7m26-51v8m27 21v5";
  const lightning = storm ? `<g class="lightning" opacity="0" fill="none" stroke-linejoin="bevel">
    <path d="m628 48-20 26 11-3-23 32 7-25-10 4Z" fill="#e3edee"/>
    <path d="m607 76-15 8-6 11m15-10 9 3" stroke="#d4dfe7" stroke-width="1.3"/></g>` : "";
  const pulse = storm ? ".lightning { animation: distant-lightning 37s linear -26s infinite; }" : "";
  const flash = storm ? "@keyframes distant-lightning { 0%, 77%, 79%, 100% { opacity: 0; } 77.65% { opacity: .95; } }" : "";
  return {
    SKY_DESCRIPTION: storm ? "A shelf of dark clouds hangs over heavy rain and occasional lightning." : "A light shower falls beneath a low bank of clouds.",
    SKY_EVENT: `<defs>
      <linearGradient id="cloud-ceiling" x2="0" y2="1">
        <stop stop-color="{{DEEP}}"/><stop offset=".75" stop-color="{{RIDGE_SHADE}}"/><stop offset="1" stop-color="{{CLOUD_SHADE}}"/>
      </linearGradient>
      <linearGradient id="rain-haze" x2="0" y2="1">
        <stop stop-color="{{CLOUD_SHADE}}" stop-opacity=".62"/><stop offset="1" stop-color="{{FOAM}}" stop-opacity=".04"/>
      </linearGradient>
      <pattern id="rainclouds" patternUnits="userSpaceOnUse" width="900" height="144" viewBox="0 0 900 144">
        <path d="M0 0H900V74Q873 81 847 70T778 68Q742 90 718 83 682 95 652 81 615 82 589 64 564 73 535 69 500 89 462 72 417 96 375 85 337 99 297 83 251 92 216 67 178 78 144 65 105 85 69 72 40 65 0 74Z" fill="{{CLOUD_SHADE}}" opacity=".83"/>
        <path d="M0 0H900V51Q864 55 842 43 796 60 770 45 735 48 717 35 687 46 660 41 620 60 591 49 562 61 534 52 515 73 485 70 447 88 419 72 387 77 361 58 336 65 315 50 280 64 248 50 202 63 175 40 125 58 93 43 52 62 22 49L0 51Z" fill="url(#cloud-ceiling)"/>
        <path d="M0 0H900V20Q861 19 836 11 785 31 749 20 698 45 662 28 616 44 578 30 545 46 515 36 478 57 440 42 395 55 361 30 314 44 271 25 209 39 170 17 123 32 89 19 52 30 20 18 9 19 0 20Z" fill="{{TRUNK}}" opacity="${storm ? ".46" : ".15"}"/>
        <path d="M204 82q16 3 28 0 27 8 47 3-17 11-36 8-25 1-39-11Zm407-12q19 4 30-1 16 9 37 7-20 10-35 5-18 2-32-11Z" fill="{{CLOUD_SHADE}}" opacity=".64"/>
      </pattern>
      <pattern id="raindrops" patternUnits="userSpaceOnUse" width="${density}" height="80" patternTransform="matrix(1 0 ${shear} 1 0 0)">
        <path d="${drops}" fill="none" stroke="{{FOAM}}" stroke-width="${storm ? 1.4 : 1}" stroke-linecap="round"/>
      </pattern>
    </defs>
    <rect width="900" height="144" fill="url(#sky)"/>
    <path d="m225 56 113 2-66 86h-94Zm419 4 73 2-38 82h-89Z" fill="url(#rain-haze)"/>
    <rect class="cloud-front" width="1800" height="144" fill="url(#rainclouds)"/>
    ${lightning}`,
    WATER_EVENT: `<path d="M17 152q42-3 86-1m35 7q39-4 69-2m46-7 64-1m51 5q31-4 72-2m48 7 99-2m45-8 68-1m33 7q52-3 96-1M381 176l77-3m66 12 109-3m59-10 68-2" fill="none" stroke="{{FOAM}}" stroke-linecap="round" opacity="${storm ? ".53" : ".28"}" stroke-width="${storm ? 1.5 : 1}"/>`,
    FOREGROUND_WEATHER: `<rect id="rainfall" class="falling-rain" x="-50" y="-80" width="950" height="320" fill="url(#raindrops)" opacity="${storm ? ".48" : ".36"}"/>`,
    EVENT_MOTION: `.cloud-front { animation: drift ${storm ? 52 : 110}s linear infinite; }
      .falling-rain { animation: rain-fall ${storm ? ".63" : ".94"}s linear infinite; } ${pulse}`,
    EVENT_KEYFRAMES: `@keyframes rain-fall { to { transform: translate(${shear * 80}px,80px); } } ${flash}`
  };
}
