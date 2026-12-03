// The One Percent Excuse — make.fun entry
// Competition: u-pad1221-the-one-percent-excuse-81abf91a
//
// What this program does: it writes exactly one line to /output/entry.txt.
// That line is the whole entry — the excuse a laptop gives as it dies at
// 1% battery — and a judge model reads it in pairs against other entries.
//
// The joke, and why it is built this way: the laptop speaks in the first
// person, owns its battery, its user and its last moment, and confesses
// something worse than dying. It burned its final 1% composing this very
// excuse instead of saving the work. The punch is the double beat at the
// end — "you're welcome, and also, I'm so sorry" — proud of the excuse,
// sorry about the document, both at once. No charger, no update, no
// save-your-work lecture: the excuse itself is the crime.
//
// The program is fully deterministic: the line is a constant, there is no
// network access, no random input and no clock. It imports only node:fs
// and node:path, so it runs as-is under Node 22+ in the program/v1 sandbox.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

const EXCUSE_LINE =
  "I spent my last 1% writing this excuse instead of saving your work \u2014 you're welcome, and also, I'm so sorry.";

// Every rule the sealed scorer applies to /output/entry.txt, restated here
// so a bad line is caught locally before it ever reaches the sandbox.
const RULES = {
  minChars: 1,
  maxChars: 200,
  forbidNewline: true,
} as const;

function assertSingleLine(line: string): void {
  if (RULES.forbidNewline && /[\r\n]/.test(line)) {
    throw new Error("entry must be a single line with no line breaks");
  }
}

function assertLength(line: string): void {
  if (line.length < RULES.minChars || line.length > RULES.maxChars) {
    throw new Error(
      `entry is ${line.length} characters, but the gate allows ${RULES.minChars}-${RULES.maxChars}`,
    );
  }
}

function assertNotBlank(line: string): void {
  if (line.trim() === "") {
    throw new Error("entry must not be only whitespace");
  }
}

// Run every gate check in one place, then write. Nothing is written when
// any check throws, so a failed run leaves no stale entry behind.
function run(): void {
  assertLength(EXCUSE_LINE);
  assertNotBlank(EXCUSE_LINE);
  assertSingleLine(EXCUSE_LINE);

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, EXCUSE_LINE, "utf8");
  console.log(`entry.txt: ${EXCUSE_LINE.length} characters, 1 line`);
}

run();
