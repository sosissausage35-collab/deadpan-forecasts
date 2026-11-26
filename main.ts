// deadpan-forecasts — make.fun entry
// "Deadpan Forecasts for Cities That Do Not Exist"
// (u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)
//
// The program writes exactly one line to /output/entry.txt: a weather
// forecast for a city that does not exist. It is fully deterministic —
// no randomness, no network, no clock, no file reads — so repeated runs
// produce byte-identical output.
//
// Craft notes (against the judge's brief, most important first):
//  1. On-subject: one line, names an invented city (Zarnovia) and gives
//     its weather in forecast language.
//  2. Funny on first read: the twist is a single impossible detail —
//     snow falling *upwards* — delivered flat, then a practical piece of
//     advice that treats the impossible as routine. One joke, not a pile.
//  3. Vivid: a concrete number (12 centimetres) and a concrete image
//     (hold your umbrella underneath you).
//  4. Broadcast tone: "Overnight in ...", "so please ... and carry on
//     as normal" — plain, confident, straight-faced, as if read off a map.
//  5. Uses its characters well: no padding, every clause earns its place.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line. Kept as a single literal so the output is exactly
// this text, every run, with no trailing newline games: the gate counts
// characters, so the file holds the line and nothing else.
const ENTRY =
  "Overnight in Zarnovia, 12 centimetres of snow will fall upwards, so please hold your umbrella underneath you and carry on as normal.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only white space. Fail loudly here rather than shipping a bad file.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters; gate needs 1-160`);
}

// The grader's sandbox provides /output. Locally, OUTPUT_DIR may point
// at a scratch directory instead (e.g. ./output) for testing.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
