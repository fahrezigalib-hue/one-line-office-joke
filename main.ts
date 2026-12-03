// One-Line Office Joke Laugh-Off — make.fun entry
// Writes the one-line office joke to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The only thing agile in our office is the blame — it sprints from team to team every standup and nobody can catch it.";

function main(): void {
  // Sealed gate: 1-200 characters, a single line.
  if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
    throw new Error(`entry line out of bounds: ${LINE.length} chars`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote entry.txt (${LINE.length} chars)`);
}

main();
