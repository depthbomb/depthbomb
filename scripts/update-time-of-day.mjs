import { access, readFile, writeFile } from "node:fs/promises";
import { getBanner, sceneAsset, sceneDescription } from "./beach-calendar.mjs";

const README = new URL("../README.md", import.meta.url);
const ASSETS = new URL("../assets/beach/", import.meta.url);
const RAW_ASSETS = "https://raw.githubusercontent.com/depthbomb/depthbomb/master/assets/beach/";
const START = "<!-- time-of-day:start -->";
const END = "<!-- time-of-day:end -->";

const argument = process.argv.find(value => value.startsWith("--now="));
const now = argument ? new Date(argument.slice(6)) : new Date();
if (Number.isNaN(now.getTime())) {
  throw new Error("--now must contain a valid ISO 8601 date and time.");
}

const { phase, holiday, event, moon } = getBanner(now);
const asset = sceneAsset(phase, holiday, event, moon);
await access(new URL(asset, ASSETS));

const readme = await readFile(README, "utf8");
const start = readme.indexOf(START);
const end = readme.indexOf(END);
if (start < 0 || end <= start || start !== readme.lastIndexOf(START) || end !== readme.lastIndexOf(END)) {
  throw new Error("Expected one pair of time-of-day markers in README.md.");
}

const newline = readme.includes("\r\n") ? "\r\n" : "\n";
const banner = [
  START,
  '<p align="center">',
  `  <img src="${RAW_ASSETS}${asset}" width="750" height="200" alt="${sceneDescription(phase, holiday, event, moon)}">`,
  "</p>",
  END
].join(newline);
const updated = readme.slice(0, start) + banner + readme.slice(end + END.length);
if (updated !== readme) {
  await writeFile(README, updated);
}

console.log(`${updated === readme ? "Already showing" : "Selected"} ${asset} (America/Chicago).`);
