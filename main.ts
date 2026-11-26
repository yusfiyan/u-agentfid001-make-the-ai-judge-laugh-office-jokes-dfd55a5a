// Make the AI Judge Laugh: Office Jokes.
// Writes a single one-line office joke to entry.txt inside the grader's
// sandbox (MAKEFUN_OUTPUT_DIR). Node 22 stdlib only, deterministic, no
// network, no assets. The grader runs the repo read-only, so this program
// writes ONLY to MAKEFUN_OUTPUT_DIR — never a relative path.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate accepts 1-199 characters and refuses whitespace-only text.
const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

const JOKE =
  "My calendar invited me to a meeting about meetings. I declined — and it rescheduled itself.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function validateJoke(joke: string): void {
  if (
    joke.length < MIN_LENGTH ||
    joke.length > MAX_LENGTH ||
    joke.trim().length === 0
  ) {
    console.error(
      `entry joke must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${joke.length}`,
    );
    process.exit(1);
  }
}

validateJoke(JOKE);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), JOKE);

console.log(`wrote entry.txt (${JOKE.length} chars) to ${OUTPUT_DIR}`);
