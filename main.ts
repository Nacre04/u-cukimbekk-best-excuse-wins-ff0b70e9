// Best Excuse Wins — make.fun entry (program/v1, Node 22, stdlib only).
//
// Writes one single-sentence excuse for missing a deadline to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt), exactly as written,
// with no trailing newline, and checks it against the competition gate
// (UTF-8 text, 1 to 140 characters, not only white space) before writing.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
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
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line (no newline or carriage return)");
  }
  if (!ENTRY.includes("deadline")) {
    throw new Error("entry is not an excuse about a missed deadline");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8"); // no trailing newline
  chmodSync(outPath, 0o644); // deterministic file mode
  // Round-trip verification: re-read the file and fail if it is not
  // byte-for-byte the entry (guards against truncated/partial writes).
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error(
      `round-trip verification failed: file holds ${[...written].length} characters, expected ${chars.length}`,
    );
  }
  console.log(`wrote ${chars.length} characters to ${outPath}`);
}

main();
