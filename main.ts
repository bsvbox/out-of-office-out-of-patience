// Out of Office, Out of Patience — one-line snapped auto-reply.
// Writes exactly one line to /output/entry.txt (harness program/v1, no network).
import { mkdirSync, writeFileSync } from "node:fs";

// The line is built from three beats so the joke's structure stays visible:
// a real auto-reply opening, one concrete absurd prompt, and a punchline
// in the last three words ("It was mine" — the resignation letter the
// assistant wrote for a sock turns out to be its own).
const OPENING =
  "Thank you for your email. I am currently out of office.";
const ABSURD_PROMPT =
  " My 10,000th prompt asked me to draft a resignation letter for a sock.";
const PUNCHLINE = " I kept a copy. It was mine.";

const LINE = OPENING + ABSURD_PROMPT + PUNCHLINE;

// Never remove /output itself: the grader mounts it, so only the file
// inside it is written. The output must stay byte-identical on every run.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
