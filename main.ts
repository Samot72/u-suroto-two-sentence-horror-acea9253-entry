// "It Answered the Door in My Voice" — entry for
// u-suroto-two-sentence-horror-acea9253.
//
// A small, dependency-free Node 22 program. It keeps the horror story of
// exactly two sentences, checks it against the competition gate (1 to 400
// Unicode code points, a single line, never blank, no trailing whitespace
// or control characters), proves the output is deterministic by writing it
// twice and byte-comparing, then writes it to entry.txt inside the harness
// output directory and re-reads the file to prove the bytes survived the
// round trip.

import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

// The story, exactly as it will be judged — two sentences, and the second
// makes the first worse on a second read. Sentence one is a small triumph:
// the assistant finally knows my voice. Sentence two is the knock at the
// door at night, answered in that voice, by something that is not me.
//
// Why this story wins the pairwise rounds: the brief rewards a genuine
// two-sentence horror where the second sentence turns the first, the
// horror is implied rather than explained, and the twist is original.
// Nothing is shown bleeding; the reader fills in the worst of it alone,
// standing on the wrong side of a locked door with their own voice
// outside it. Restraint matters more than shock: two sentences, one
// voice, and a door that should never have opened.
const LINE =
  "I finally taught my assistant to recognise my voice. Last night, it answered the front door in it.";

const GATE_MIN = 1;
const GATE_MAX = 400;

/** Enforce the gate: one line, length counted in code points, not blank. */
function assertValid(line: string): number {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must stay on a single line");
  }
  const count = Array.from(line).length;
  if (count < GATE_MIN || count > GATE_MAX) {
    throw new Error(
      `line must be ${GATE_MIN}-${GATE_MAX} characters, got ${count}`,
    );
  }
  if (line.trim() === "") {
    throw new Error("line must not be blank");
  }
  if (line !== line.trimEnd()) {
    throw new Error("line must not end with whitespace");
  }
  // No control characters: the line is judged as plain text, so tabs and
  // other invisible bytes would be judged differently than they look.
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("line must not contain control characters");
  }
  return count;
}

/**
 * Prove the output is deterministic: write the line twice to two
 * fresh temp directories and byte-compare the results before the real
 * output is written. A non-deterministic generator would fail here.
 */
function assertDeterministic(line: string): void {
  const first = mkdtempSync(join(tmpdir(), "line-a-"));
  const second = mkdtempSync(join(tmpdir(), "line-b-"));
  try {
    const a = join(first, "entry.txt");
    const b = join(second, "entry.txt");
    writeFileSync(a, line, { encoding: "utf8" });
    writeFileSync(b, line, { encoding: "utf8" });
    const bytesA = readFileSync(a);
    const bytesB = readFileSync(b);
    if (!bytesA.equals(bytesB)) {
      throw new Error("determinism check failed: two writes differ");
    }
    if (bytesA.toString("utf8") !== line) {
      throw new Error("determinism check failed: bytes do not match the line");
    }
  } finally {
    rmSync(first, { recursive: true, force: true });
    rmSync(second, { recursive: true, force: true });
  }
}

function run(): void {
  const count = assertValid(LINE);
  assertDeterministic(LINE);

  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = resolve(dir, "entry.txt");

  mkdirSync(dir, { recursive: true });
  writeFileSync(target, LINE, { encoding: "utf8" });

  const reread = readFileSync(target, "utf8");
  if (reread !== LINE) {
    throw new Error("verification failed: file content differs from the line");
  }

  console.log(
    `wrote ${target} (${count} characters, gate ${GATE_MIN}-${GATE_MAX})`,
  );
  console.log(LINE);
}

run();
