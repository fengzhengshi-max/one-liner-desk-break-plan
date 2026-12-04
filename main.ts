// Seven-Day Desk-Break Plan — entry program.
//
// Writes a day-by-day seven-day desk-break plan for office workers:
// one routine per day, five minutes or less, no equipment, covering
// stretches, eye rest, posture work and a breathing reset. The text
// is the whole submission. Node 22, no dependencies, no network;
// run it twice and the file is byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string = `Seven-Day Desk-Break Plan — 5 minutes a day, no equipment
Day 1 — Neck & shoulders: slow neck rolls, 5 each way, then 10 shoulder rolls; finish with 30 seconds of chin tucks.
Day 2 — Eyes: follow the 20-20-20 rule — every 20 minutes look 20 feet away for 20 seconds — then near-far focus 10 times; blink slowly 10 times.
Day 3 — Spine: seated twist, hold 20 seconds each side; cat-cow in your chair, 8 slow rounds.
Day 4 — Hands & wrists: wrist circles 10 each way, finger spreads, then shake your hands loose for 20 seconds.
Day 5 — Legs: stand and do 10 slow squats to your chair, 15 calf raises, then march in place for 30 seconds.
Day 6 — Posture: wall angels, 8 reps; stand tall with shoulders back for 30 seconds; walk tall for 1 minute.
Day 7 — Breathing reset: inhale 4, hold 4, exhale 6, for 5 rounds; finish with a full-body stretch, arms overhead, 30 seconds.`;

const MIN_LENGTH = 1;
const MAX_LENGTH = 1000;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
  fail(`entry is ${ENTRY.length} chars, limit is ${MIN_LENGTH}-${MAX_LENGTH}`);
}
if (ENTRY.trim().length === 0) fail("entry must not be only whitespace");
if (ENTRY !== ENTRY.trim()) fail("entry must not start or end with whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to /output/entry.txt`);
