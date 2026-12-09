// Best Excuse Wins — make.fun entry (program/v1, Node 22, stdlib only).
//
// Writes one single-sentence excuse for missing a deadline to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt), exactly as written,
// with no trailing newline, and checks it against the competition gate
// (UTF-8 text, 1 to 140 characters, not only white space) before writing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I missed the deadline because I spent the last three hours writing a much better excuse for missing it.";

const MAX_CHARS = 140;

function main(): void {
  // Gate check, mirroring the competition's sealed scorer:
  // 1 to 140 characters, not only white space.
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry is ${chars.length} characters, outside the 1-${MAX_CHARS} gate`,
    );
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (!ENTRY.includes("deadline")) {
    throw new Error("entry is not an excuse about a missed deadline");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8"); // no trailing newline
  console.log(`wrote ${chars.length} characters to ${outPath}`);
}

main();
