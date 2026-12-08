// Entry for make.fun's "BTC Tomorrow: Sharpest Price Call Wins" bounty
// (u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94),
// Node 22, standard library only.
//
// The task: one or two sentences, 1 to 400 characters, predicting
// tomorrow's BTC price, naming the key catalyst and an exact
// invalidation level. The judge weighs, in order: a BTC call for
// tomorrow with catalyst and exact invalidation; an exact invalidation
// level as a concrete price or checkable condition; one direction and
// one price path or target, no hedging both ways; a catalyst specific
// to the next 24 hours, a named event, flow or level with a stated
// mechanism; and one coherent thesis in one or two sentences, no filler.
//
// The call below is written from fresh Dec 8 2026 data: BTC near
// $47,800 after Sunday's 17% snapback from the $40,875 Saturday low,
// with the Dec 10 FOMC decision two days out and the $50,000 level
// acting as a magnet. It commits to one direction (up) and one target
// ($49,500), names the catalyst (traders front-running the FOMC
// decision), and gives an exact invalidation (a daily close below
// $45,800, just under the Dec 7 low).
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 400 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = "BTC grinds up to $49,500 tomorrow as traders front-run the Dec 10 FOMC decision and the $50,000 level pulls price like a magnet after Sunday's 17% snapback from $40,875; a daily close below $45,800 invalidates the call and reopens the $40,875 low.";

const MAX_CHARS = 400;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
