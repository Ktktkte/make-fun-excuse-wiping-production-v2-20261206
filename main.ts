// The Excuse You Blurt Out After Wiping Production — v2 entry
// Writes one line (<=140 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: the same bytes on every run.
//
// All paths resolve relative to this script file, never process.cwd().
// Only the output directory given by $MAKEFUN_OUTPUT_DIR is written to;
// the script's own directory is never written into, and the output
// directory is never removed — only created and written into.

import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Resolve the script's own directory; every path below is anchored here.
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

function buildEntry(): string {
  const line =
    "Good news: the database is finally GDPR-compliant — it holds no personal data whatsoever.";
  if (line.length > 140) {
    throw new Error(`entry line is ${line.length} chars, over the 140-char limit`);
  }
  return line;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, buildEntry(), "utf8");
}

main();
