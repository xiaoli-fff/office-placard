// Office Artifacts — The One-Line Placard
//
// One ordinary office object, re-labelled as an excavated ancient artefact.
// The placard below is the entire submission: a single line of museum copy,
// at most 180 characters, written in the voice of a very dry curator.
//
// This program is fully deterministic: no input, no randomness, no network.
// It writes the placard line to `entry.txt` inside the output directory
// (`$MAKEFUN_OUTPUT_DIR` when set, otherwise `/output`) and refuses to
// write anything that fails the entry rules.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The placard text. One line, 154 characters.
const ENTRY =
  "Paper shredder, c. 2004, steel teeth. A confessional for documents: sins fed in whole, absolution in strips. Unearthed on the fourth floor; gift of Legal.";

// Maximum placard length in characters (counted by code point, not UTF-16 unit).
const MAX_CHARS = 180;

// Count characters the way the rules do: one code point = one character,
// so astral-plane characters (emoji, rare glyphs) count once, not twice.
function charCount(line: string): number {
  return [...line].length;
}

// Each entry rule gets its own gate, so a failure names the rule it broke
// instead of hiding inside one combined check.
function validateNotBlank(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
}

function validateSingleLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function validateLength(line: string): void {
  const n = charCount(line);
  if (n < 1 || n > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${n}`);
  }
}

// The entry rules, checked before anything is written:
//   - non-blank
//   - exactly one line (no line breaks)
//   - 1 to 180 characters long
function validateEntry(line: string): void {
  validateNotBlank(line);
  validateSingleLine(line);
  validateLength(line);
}

function main(): void {
  validateEntry(ENTRY);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");

  console.log(`wrote entry.txt (${charCount(ENTRY)} characters)`);
}

main();
