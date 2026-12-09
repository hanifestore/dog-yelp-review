// A Dog's One-Line Yelp Review
// Writes a single line — a dog's Yelp review of the squirrel outside
// the window — to /output/entry.txt. The line is a fixed string: the
// entry is the line itself, so the program is deterministic by
// construction — same output every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The squirrel in the oak outside my window has taunted me 41 mornings in a row and never once climbed down. One star — worst neighbor, best cardio, and I'll chase him again tomorrow.";

// The bounty gate allows 1-200 characters, and the judge rewards one
// line with no wasted clauses, so this entry holds itself to 200.
// Validate the line structurally before touching the filesystem, so a
// bad string can never produce a bad entry: length in range, no line
// breaks, no stray leading/trailing whitespace.
function validateLine(line) {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line, no line breaks allowed");
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
