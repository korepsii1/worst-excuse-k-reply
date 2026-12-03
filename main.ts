// Worst Excuse for Replying "k" — make.fun $2 entry
// A deterministic program: it writes one single-line excuse to /output/entry.txt.
// The excuse is the whole submission. The sealed gate is:
// entry.txt must be 1-280 UTF-8 characters, exactly one line, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I got abducted by a crew of karaoke-obsessed aliens, they demanded a one-word signal, and my panicked vocal cords could only manage a strained 'k' before they vanished.";

// Self-check: the entry must satisfy the sealed gate, or the run fails loudly.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`entry is ${charCount} characters, must be 1-280`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be exactly one line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n");
console.log(`wrote ${charCount}-character entry to /output/entry.txt`);
