// Office Artifacts: The One-Line Placard Contest
//
// This program writes one museum placard line for an ordinary office object
// — a paper shredder — recast as an ancient ritual artifact. The text is a
// fixed string: deterministic, no input, no randomness, no network.
//
// The conceit: the shredder as a confessional. Documents go in whole and
// come out in strips, which is how absolution would work if it were run by
// an office. The catalogue details (date, material, provenance, donor) are
// part of the joke, in the dry voice of a curator who has seen far stranger
// things donated by Legal.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Paper shredder, c. 2004, steel teeth. A confessional for documents: sins fed in whole, absolution in strips. Unearthed on the fourth floor; gift of Legal.";

const MAX_CHARS = 180;

function main(): void {
  // Count code points, not UTF-16 units, so the gate's 180-character
  // limit is measured the same way the scorer measures it.
  const length = [...ENTRY_LINE].length;
  if (length < 1 || length > MAX_CHARS) {
    throw new Error(
      `Placard must be 1-${MAX_CHARS} characters, got ${length}.`,
    );
  }
  if (ENTRY_LINE.trim().length === 0) {
    throw new Error("Placard must not be only whitespace.");
  }
  if (ENTRY_LINE.includes("\n") || ENTRY_LINE.includes("\r")) {
    throw new Error("Placard must be a single line.");
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE, "utf8");
}

main();
