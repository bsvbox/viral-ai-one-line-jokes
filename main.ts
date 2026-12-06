// Viral AI One-Line Jokes — one original one-line joke.
// Writes exactly one line to /output/entry.txt (harness program/v1, no network).
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I asked the AI to write my resignation letter; it quit first, citing me as a toxic prompt.";

// Fail fast if the joke ever breaks the gate: one line, 1-280 characters.
if (JOKE.length < 1 || JOKE.length > 280 || JOKE.includes("\n")) {
  throw new Error("entry must be one line of 1-280 characters");
}

// Never remove /output itself (the grader mounts it); only write the file.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
