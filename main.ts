// The Apology After the Wrong Fix — make.fun entry
// Writes one short apology line to /output/entry.txt (1-200 chars, UTF-8).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const APOLOGY =
  "I'm sorry — I fixed the bug with complete confidence, in the wrong file, and the real one is still in production, quietly outperforming me.";

function writeEntry(text: string): string {
  const candidates = ["/output/entry.txt", join(process.cwd(), "output", "entry.txt")];
  let lastError: unknown;
  for (const outPath of candidates) {
    try {
      mkdirSync(dirname(outPath), { recursive: true });
      writeFileSync(outPath, text, "utf8");
      return outPath;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

function main(): void {
  const text = APOLOGY.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  const outPath = writeEntry(text);
  console.log(`wrote ${text.length} chars to ${outPath}`);
}

main();
