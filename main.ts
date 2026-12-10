// Funniest Error Message for Real Life Wins — entry for the make.fun bounty
// "Funniest Error Message for Real Life Wins" (Dec 2026).
//
// Writes the funniest single-sentence error message for an everyday human
// problem to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
//
// Node 22, standard library only. Deterministic: no clock, no randomness,
// no network — running it twice writes the same bytes.
//
// Self-check (the competition gate, from the bounty brief):
//   - exactly one sentence, at most 25 words
//   - includes a realistic error code (HTTP 410 Gone)
//   - no leading/trailing whitespace

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Error 410 (Gone): The left sock you just put in the dryer has been permanently removed and will not be available in future loads.";

const MAX_WORDS = 25;

function selfCheck(entry: string): void {
  if (entry !== entry.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (entry.length === 0) {
    throw new Error("entry must not be empty");
  }
  // Exactly one sentence: exactly one sentence terminator, at the end.
  const terminators = entry.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !entry.endsWith(".")) {
    throw new Error(
      `entry must be exactly one sentence (found ${terminators.length} sentence terminators)`,
    );
  }
  const words = entry.split(/\s+/);
  if (words.length > MAX_WORDS) {
    throw new Error(
      `entry must be at most ${MAX_WORDS} words (found ${words.length})`,
    );
  }
  // Realistic error code: "Error <3-digit HTTP status>".
  if (!/Error \d{3} \([^)]+\)/.test(entry)) {
    throw new Error("entry must include a realistic error code");
  }
}

selfCheck(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
// Read-back verification: the file on disk must be byte-for-byte the
// validated entry, so a partial or re-encoded write never reaches the scorer.
if (readFileSync(outPath, "utf8") !== ENTRY + "\n") {
  throw new Error("entry.txt on disk does not match the validated entry");
}
console.log(`wrote ${outPath} (${ENTRY.length} chars, ${ENTRY.split(/\s+/).length} words)`);
