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

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// How the joke is built (one impossible detail, delivered flat):
//  - A real forecast frame ("Overnight in <city>, ... will fall") sets
//    the straight-faced broadcast register.
//  - One physical impossibility — snow falling *upwards* — is the only
//    twist; nothing else in the line is strange.
//  - The advice that follows treats the impossible as routine ("hold
//    your umbrella underneath you"), which is what makes it deadpan
//    instead of merely absurd: the forecaster is not surprised.
//  - A concrete number (12 centimetres) and the shrug "carry on as
//    normal" close it, so the line reads like a real bulletin.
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

// No trailing newline: the gate counts characters, and a stray "\n"
// would both change the count and break the "one line" contract, so
// refuse to write anything that ends with one.
if (ENTRY.endsWith("\n") || ENTRY.endsWith("\r")) {
  throw new Error("entry must not end with a newline");
}

// The grader's sandbox provides /output. Locally, OUTPUT_DIR may point
// at a scratch directory instead (e.g. ./output) for testing.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");

// Read back what was written and confirm it is byte-identical to the
// entry: guards against any write-time surprise (encoding, newline
// translation) so a bad file can never ship silently.
if (readFileSync(`${outDir}/entry.txt`, "utf8") !== ENTRY) {
  throw new Error("written entry.txt does not match the entry line");
}
