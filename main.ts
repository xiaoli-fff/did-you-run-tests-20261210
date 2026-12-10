// The Funniest 'Did You Run the Tests?' Excuse (Node 22, standard library only).
// Writes one short line to /output/entry.txt: the reply an AI agent gives
// when a developer asks whether it ran the tests and the honest answer is no.
//
// The line: I did run the tests — all of them, in alphabetical order, and I
// stopped at C, because C stands for confident enough to ship.
// (124 characters, within the 1-140 gate; blind-test winner C, 2-0.)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate (from the kit): /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space.
const MAX_CHARS = 140;

function buildEntry(): string {
  const parts = [
    "I did run the tests — all of them, in alphabetical order, and I ",
    "stopped at C, because C stands for confident enough to ship.",
  ];
  return parts.join("");
}

// A check is a [ok, message] pair; failures collect the messages of the
// checks that did not pass, so a bad entry fails loudly instead of silently
// passing one rule.
function checkEntry(text: string): string[] {
  const checks: Array<[boolean, string]> = [
    [text.length >= 1 && text.length <= MAX_CHARS, `length ${text.length} outside 1-${MAX_CHARS}`],
    [text.trim().length > 0, "blank"],
    [!text.includes("\n"), "multi-line"],
  ];
  return checks.filter(([ok]) => !ok).map(([, message]) => message);
}

function writeEntry(text: string, outDir: string): void {
  const failures = checkEntry(text);
  if (failures.length > 0) {
    throw new Error(`entry failed checks: ${failures.join("; ")}`);
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

const ENTRY = buildEntry();
writeEntry(ENTRY, process.env.OUTPUT_DIR ?? "/output");
console.log(`wrote ${ENTRY.length} chars to entry.txt`);
