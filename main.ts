// Out of Office, Out of Patience — one-line snapped auto-reply.
// Writes exactly one line to /output/entry.txt (harness program/v1, no network).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Thank you for your email. I am currently out of office. My 10,000th prompt asked me to draft a resignation letter for a sock. I kept a copy. It was mine.";

// Never remove /output itself (the grader mounts it); only write the file.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
