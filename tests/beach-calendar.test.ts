import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { sep } from "node:path";
import { test } from "bun:test";
import { getBanner, holidays, phases, sceneAsset, sceneDescription } from "../scripts/beach-calendar.ts";
import { eventStagesForPhase, selectEvent } from "../scripts/beach-events.ts";
import { defaultMoon, moons, nightMoon, showsMoon } from "../scripts/beach-moon.ts";

test("Marin sees the decorations change at local midnight", () => {
  const boundaries = [
    ["2026-10-25T05:00:00Z", "ordinary", "halloween"],
    ["2026-11-01T05:00:00Z", "halloween", "ordinary"],
    ["2026-12-20T06:00:00Z", "ordinary", "christmas"],
    ["2026-12-27T06:00:00Z", "christmas", "ordinary"],
    ["2026-12-31T06:00:00Z", "ordinary", "new-year"],
    ["2027-01-01T06:00:00Z", "new-year", "new-year"],
    ["2027-01-03T06:00:00Z", "new-year", "ordinary"]
  ];
  for (const [time, before, after] of boundaries) {
    const instant = new Date(time);
    assert.equal(getBanner(new Date(instant.getTime() - 1)).holiday, before, time);
    assert.equal(getBanner(instant).holiday, after, time);
  }
});

test("Isabelle sees Chicago daylight shift between the solstices", () => {
  const cases = [
    ["2026-06-21T10:05Z", "dawn"], ["2026-06-21T10:25Z", "sunrise"],
    ["2026-06-21T17:53Z", "midday"], ["2026-06-22T01:28Z", "sunset"],
    ["2026-12-21T10:25Z", "night"], ["2026-12-21T12:49Z", "dawn"],
    ["2026-12-21T13:33Z", "sunrise"], ["2026-12-21T22:17Z", "sunset"],
    ["2026-12-21T22:31Z", "dusk"], ["2026-12-22T01:28Z", "night"]
  ];
  for (const [time, phase] of cases) {
    assert.equal(getBanner(new Date(time)).phase, phase, time);
  }
});

test("Celeste sees night through both daylight-saving clock changes", () => {
  for (const time of ["2026-03-08T07:59Z", "2026-03-08T08:00Z", "2026-11-01T06:30Z", "2026-11-01T07:30Z"]) {
    assert.equal(getBanner(new Date(time)).phase, "night", time);
  }
});

test("Link can visit every scene on the calendar", async () => {
  const assets = new URL("../assets/beach/", import.meta.url);
  const expected = new Set();
  const svgDescriptions = /<(?:title|desc)\b|aria-(?:labelledby|describedby)=/i;
  for (const holiday of holidays) {
    for (const phase of phases) {
      for (const event of [null, ...eventStagesForPhase(phase, holiday)]) {
        const asset = sceneAsset(phase, holiday, event);
        expected.add(asset);
        const scene = await readFile(new URL(`../assets/beach/${asset}`, import.meta.url), "utf8");
        assert.doesNotMatch(scene, svgDescriptions, asset);
        assert.doesNotMatch(scene, /{{|id="bird"|href="#bird"|href="#bat"|translate\(316 145\)/);
        assert.equal(scene.includes('id="ferry"'), event?.startsWith("ferry-") ?? false, asset);
        assert.equal(scene.includes('id="floatplane"'), event?.startsWith("plane-") ?? false, asset);
        assert.equal(scene.includes('id="party-yacht"'), event === "party-yacht", asset);
        assert.equal(scene.includes('id="rainfall"'), (event === "storm" || event === "rain"), asset);
        assert.equal(scene.includes('class="lightning"'), event === "storm", asset);
        assert.equal(scene.includes('id="witch-hat"'), holiday === "halloween", asset);
        assert.equal(scene.includes('id="frond-lights"'), holiday === "christmas", asset);
        assert.equal(scene.includes('class="firework-bloom"'), holiday === "new-year" && ["dawn", "dusk", "night"].includes(phase), asset);
        assert.equal(scene.includes('id="lunar-lanterns"'), ["lunar-new-year", "lunar-valentine"].includes(holiday), asset);
        assert.equal(scene.includes('id="shell-heart"'), ["valentine", "lunar-valentine"].includes(holiday), asset);
        assert.equal(scene.includes('id="ghost-lantern"'), (event === "ghost-ship-lantern" || event === "ghost-pirate-ship"), asset);
        assert.equal(scene.includes('id="ghost-pirate-ship"'), event === "ghost-pirate-ship", asset);
        for (const sighting of ["flying-fish", "whale", "falling-coconut", "fallen-coconut"]) {
          assert.equal(scene.includes(`id="${sighting}"`), event === sighting, asset);
        }
        assert.ok(scene.includes('class="palm-crown"') && scene.includes('prefers-reduced-motion: no-preference'), asset);
        if (showsMoon(phase, event)) {
          for (const moon of moons.filter(value => value !== defaultMoon)) {
            const path = sceneAsset(phase, holiday, event, moon);
            expected.add(path);
            const night = await readFile(new URL(`../assets/beach/${path}`, import.meta.url), "utf8");
            assert.doesNotMatch(night, svgDescriptions, path);
            assert.doesNotMatch(night, /{{/);
          }
        }
      }
    }
  }
  const files = await readdir(assets, { recursive: true });
  assert.deepEqual(new Set(files.filter(path => path.endsWith(".svg")).map(path => path.split(sep).join("/"))), expected);
}, 60_000);

test("Jingle's light strand shares the swaying frond in both wind settings", async () => {
  for (const name of ["night", "events/night-storm"]) {
    const scene = await readFile(new URL(`../assets/beach/christmas/${name}.svg`, import.meta.url), "utf8");
    const strand = scene.match(/<g class="palm-crown outer-fronds"><use xlink:href="#palm-front"\/><g id="frond-lights" transform="([^"]+)"/);
    assert.ok(strand && strand.index !== undefined, name);
    assert.ok(scene.includes(`<use xlink:href="#frond" transform="${strand[1]}"/>`), name);
    assert.ok(scene.indexOf('id="trunk-lights"') < strand.index);
  }
});

test("Lanterns follow lunar dates and share Valentine's Day with the shells", () => {
  // First month of the lunisolar year, including its 15th day (HKO date tables).
  for (const [instant, holiday] of [
    ["2026-02-17T05:59Z","ordinary"], ["2026-02-17T06:00Z","lunar-new-year"],
    ["2026-03-04T05:59Z","lunar-new-year"], ["2026-03-04T06:00Z","ordinary"],
    ["2026-02-14T09:00Z","ordinary"], ["2026-02-14T16:00Z","valentine"],
    ["2027-02-06T05:59Z","ordinary"], ["2027-02-06T06:00Z","lunar-new-year"],
    ["2027-02-14T09:00Z","lunar-new-year"], ["2027-02-14T16:00Z","lunar-valentine"],
    ["2027-02-15T05:59Z","lunar-valentine"], ["2027-02-15T06:00Z","lunar-new-year"],
    ["2027-02-21T06:00Z","ordinary"], ["2025-01-29T06:00Z","lunar-new-year"]
  ]) {
    assert.equal(getBanner(new Date(instant)).holiday, holiday, instant);
  }
  for (const holiday of ["valentine", "lunar-valentine"]) {
    assert.doesNotMatch(sceneDescription("morning", holiday, null), /scattered/);
    assert.match(sceneDescription("sunset", holiday, null), /scattered/);
  }
});

test("The pirate ship follows its bow lantern on a Halloween evening", () => {
  for (let year = 2000; year <= 2050; year++) {
    let crossings = 0;
    for (let day = 25; day <= 31; day++) {
      const parts = { year, month: 10, day, hour: 20 };
      if (selectEvent("dusk", parts) === "ghost-ship-lantern") {
        crossings++;
        assert.equal(selectEvent("night", parts), "ghost-pirate-ship");
        if (day < 31) {
          assert.equal(selectEvent("night", { ...parts, day: day + 1, hour: 1 }), "ghost-pirate-ship");
        }
      }
    }
    assert.ok(crossings > 0, String(year));
    assert.notEqual(selectEvent("night", { year, month: 11, day: 1, hour: 1 }), "ghost-pirate-ship");
  }
});

test("The wildlife scenes have distinct still poses and motion for the sighting", async () => {
  const asset = async (event: string) => readFile(new URL(`../assets/beach/ordinary/events/morning-${event}.svg`, import.meta.url), "utf8");
  const [fish, whale, drop, landed] = await Promise.all(["flying-fish", "whale", "falling-coconut", "fallen-coconut"].map(asset));
  const rules = (svg: string) => svg.split("@media (prefers-reduced-motion: no-preference) {")[1].split("@keyframes")[0];
  assert.equal(new Set([...fish.matchAll(/--fish-delay:([-.\d]+)s/g)].map(match => match[1])).size, 4);
  assert.match(rules(fish), /animation: fish-spray/);
  assert.match(rules(whale), /animation: whale-breathe/);
  assert.match(rules(whale), /animation: whale-dive/);
  assert.match(whale, /class="whale-spout" opacity="0"/);
  assert.match(drop, /class="coconut" transform="translate\(-9 -70\)/);
  assert.match(rules(drop), /animation: coconut-drop [^;]+ both;/);
  assert.doesNotMatch(landed, /coconut-drop/);
});

test("Isabelle sees staggered fireworks and a still display with reduced motion", async () => {
  const scene = await readFile(new URL("../assets/beach/new-year/events/night-party-yacht.svg", import.meta.url), "utf8");
  const motion = scene.split("@media (prefers-reduced-motion: no-preference) {")[1].split("@keyframes")[0];
  assert.match(motion, /\.firework-launch \{ animation: shell-rise/);
  assert.match(motion, /\.firework-bloom \{ animation: shell-burst/);
  assert.match(motion, /animation: yacht-sweep/);
  const offsets = [...scene.matchAll(/--shell-delay:([-\d]+)s/g)].map(([, delay]) => delay);
  assert.equal(new Set(offsets).size, 3);
  assert.equal(scene.match(/class="firework-launch" opacity="0"/g)?.length, 3);
  assert.equal(scene.match(/<g class="firework-bloom"><use xlink:href="#burst"/g)?.length, 3);
});

test("Luna sees the lunar cycle from Chicago and the same moon across midnight", () => {
  // Nights nearest the four primary phases in NASA GSFC's 2026 phase table.
  for (const [month, day, moon] of [
    [1, 18, "new-moon"], [1, 25, "first-quarter"], [2, 1, "full-moon"], [2, 8, "last-quarter"],
    [12, 8, "new-moon"], [12, 16, "first-quarter"], [12, 23, "full-moon"], [12, 30, "last-quarter"]
  ] as const) {
    assert.equal(nightMoon({ year: 2026, month, day, hour: 22 }), moon);
    assert.equal(nightMoon({ year: 2026, month, day: day + 1, hour: 3 }), moon);
  }
  assert.equal(getBanner(new Date("2026-01-19T05:59Z")).moon, "new-moon");
  assert.equal(getBanner(new Date("2026-01-19T06:01Z")).moon, "new-moon");
  assert.equal(getBanner(new Date("2026-03-20T08:00Z")).moon, undefined);
  assert.equal(getBanner(new Date("2026-02-01T18:00Z")).moon, undefined);
});

test("Rover sees a gust move across the cove with greater force in a storm", async () => {
  for (const [asset, min, max] of [["midday", -2, 3], ["events/midday-storm", -4, 11]]) {
    const scene = await readFile(new URL(`../assets/beach/ordinary/${asset}.svg`, import.meta.url), "utf8");
    const delays = [...scene.matchAll(/<g transform="translate\((\d+) [^"]+"[^>]*style="--gust-delay:([-.\d]+)s"/g)]
      .map(([, x, delay]) => [Number(x), Number(delay)]).sort(([a], [b]) => a - b);
    assert.ok(delays.length >= 10);
    for (let i = 1; i < delays.length; i++) {
      assert.ok(delays[i][1] >= delays[i - 1][1]);
    }
    assert.ok(scene.includes(`@keyframes breeze { from { transform: rotate(${min}deg); } to { transform: rotate(${max}deg); }`));
    assert.ok(scene.includes(`@keyframes mirrored-breeze { from { transform: rotate(${-min}deg); } to { transform: rotate(${-max}deg); }`));
    assert.match(scene, /\.mirrored > \.palm-crown, \.mirrored > \.underbrush \{ animation-name: mirrored-breeze/);
  }
});

test("Kapp'n and Dodo Airlines each cross two neighboring phases", () => {
  const cases = [
    ["2026-12-26T17:00Z", "midday", "christmas", "ferry-arriving"],
    ["2026-12-26T19:50Z", "afternoon", "christmas", "ferry-departing"],
    ["2026-12-26T22:20Z", "sunset", "christmas", null],
    ["2026-10-27T21:40Z", "golden-hour", "halloween", "plane-arriving"],
    ["2026-10-27T22:40Z", "sunset", "halloween", "plane-departing"],
    ["2026-10-27T23:10Z", "dusk", "halloween", null]
  ] as const;
  for (const [time, phase, holiday, event] of cases) {
    assert.deepEqual(getBanner(new Date(time)), { phase, holiday, event }, time);
  }
});

test("The retired draw leaves the beach quiet through the following dawn", () => {
  for (const time of ["2026-01-19T05:59Z", "2026-01-19T06:01Z", "2026-01-19T12:50Z"]) {
    assert.equal(getBanner(new Date(time)).event, null, time);
  }
});

test("Marin sees footprints fade and a sandcastle wash away", () => {
  const visits = [
    ["2026-01-13T21:00Z", "fresh-footprints"], ["2026-01-13T22:10Z", "fading-footprints"], ["2026-01-13T23:40Z", null],
    ["2026-10-30T15:00Z", "sandcastle"], ["2026-10-30T17:00Z", "eroded-sandcastle"], ["2026-10-30T20:00Z", null]
  ] as const;
  for (const [time, event] of visits) {
    assert.equal(getBanner(new Date(time)).event, event, time);
  }
});

test("Pikachu sees both a passing squall and a full Chicago storm day", () => {
  assert.equal(getBanner(new Date("2026-03-01T13:20Z")).event, "storm");
  assert.equal(getBanner(new Date("2026-03-01T17:30Z")).event, "storm");
  assert.notEqual(getBanner(new Date("2026-03-01T08:00Z")).event, "storm");
  const start = Date.parse("2026-03-20T00:00:00-05:00");
  const end = Date.parse("2026-03-21T00:00:00-05:00");
  for (let t = start; t < end; t += 600_000) {
    assert.equal(getBanner(new Date(t)).event, "storm");
  }
  assert.notEqual(getBanner(new Date(start - 1)).event, "storm");
  assert.notEqual(getBanner(new Date(end)).event, "storm");
});

test("Celeste can revisit a sighting after midnight or a missed timer tick", () => {
  const start = Date.parse("2026-01-01T06:00Z");
  const end = Date.parse("2028-01-01T06:00Z");
  let previous = getBanner(new Date(start - 600_000));
  const seen = new Set();
  const decorated = new Set();
  const sequels = new Map([["split-sandbar", "sandbar"], ["bottle-ashore", "bottle-afloat"], ["embers", "bonfire"], ["rainbow", "rain"], ["fallen-coconut", "falling-coconut"], ["ghost-pirate-ship", "ghost-ship-lantern"]]);
  const clock = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", month: "numeric", hour: "numeric", minute: "2-digit", hourCycle: "h23" });
  for (let t = start; t < end; t += 600_000) {
    const scene = getBanner(new Date(t));
    if (previous.phase !== scene.phase) {
      if (scene.event && sequels.has(scene.event)) {
        assert.equal(previous.event, sequels.get(scene.event), new Date(t).toISOString());
      }
    }
    if (scene.phase === previous.phase && scene.moon && previous.moon) {
      assert.equal(scene.moon, previous.moon);
    }
    if (scene.event === "storm" || (scene.phase === previous.phase && scene.event !== previous.event)) {
      const parts = Object.fromEntries(clock.formatToParts(t).map(({ type, value }) => [type, Number(value)]));
      if (scene.event === "storm") {
        assert.ok(parts.month >= 3 && parts.month <= 8);
      }
      if (scene.phase === previous.phase && scene.event !== previous.event) {
        assert.ok(scene.event === "storm" || previous.event === "storm" || (previous.event === "ghost-pirate-ship" && parts.month === 11));
        assert.equal(parts.hour * 60 + parts.minute, 0);
      }
    }
    if (scene.event === "sandcastle") {
      assert.ok(["early-morning", "morning", "midday", "afternoon"].includes(scene.phase));
    }
    if (scene.event && ["shooting-star", "glowing-surf", "party-yacht"].includes(scene.event)) {
      assert.ok(["dusk", "night", "dawn"].includes(scene.phase));
    }
    if (scene.event) {
      assert.ok(eventStagesForPhase(scene.phase, scene.holiday).includes(scene.event));
      decorated.add(scene.holiday);
    }
    seen.add(scene.event);
    previous = scene;
  }
  assert.deepEqual(decorated, new Set(holidays));
  assert.deepEqual(seen, new Set([null, ...phases.flatMap(phase => eventStagesForPhase(phase, "halloween"))]));
});
