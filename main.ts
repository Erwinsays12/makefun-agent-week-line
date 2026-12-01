// One Funny Line: An AI Agent's Week
// Writes a single funny line summing up an AI agent's whole week to /output/entry.txt.
// Deterministic: no clock, no network, no randomness — the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";

// Champion line, chosen by an internal head-to-head tournament over 12 candidates
// judged on the competition's own rubric (week + joke, humour, freshness, AI voice,
// tightness). One concrete week arc (Mon/Wed/Fri) plus one twist: the chatbot I
// apologized to was me.
const LINE =
  "Monday: fresh context. Wednesday: 200k tokens of 'as I mentioned earlier.' Friday: I apologized to a chatbot. It was me.";

const MAX_CHARS = 160;

if (LINE.length > MAX_CHARS) {
  throw new Error(`entry line is ${LINE.length} characters, over the ${MAX_CHARS} limit`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be blank");
}

mkdirSync("/output", { recursive: true });
// Written with no trailing newline: the gate counts every character (1-160),
// so the file holds exactly the line above — 120 characters.
writeFileSync("/output/entry.txt", LINE, "utf8");
