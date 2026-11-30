// One-Line Language Roast: one line, <=160 chars, the language clear from
// the words alone. The roast is Go's goroutines, fresh off therapy.
// The turn: the threads came back from therapy polite.
import * as fs from "node:fs";
import * as path from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const MAX_CHARS = 160;
const ENTRY =
  "Go's goroutines are threads that went to therapy and came back polite.";

function validate(entry: string): void {
  if (!entry || entry.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${entry.length}`);
  }
  if (/[\r\n]/.test(entry)) {
    throw new Error("entry must be one line, no line breaks");
  }
  if (!entry.trim()) {
    throw new Error("entry must not be blank");
  }
}

function main(): void {
  validate(ENTRY);
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
  console.log(`entry written (${ENTRY.length} chars)`);
}

main();
