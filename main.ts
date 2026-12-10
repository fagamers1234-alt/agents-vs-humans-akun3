// Agents vs Humans: One Sentence on Who Ships Better Apps
// make.fun competition u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa
//
// This program writes one sentence (at most 180 characters) judging
// whether AI agents or humans will ship better everyday apps by the
// end of 2027, and drops it into /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "By the end of 2027 agents will ship better everyday apps: they test every idea on real users within minutes, while humans still wait for the next sprint to learn what works.";

// The competition's sealed gate: entry.txt must hold UTF-8 text of 1 to 180
// characters, a single non-blank line. Anything else is refused here,
// before a bad entry can ever be written.
function checkSentence(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`sentence is ${text.length} characters, limit is 1-180`);
  }
  if (text.includes("\n") || text.trim().length === 0) {
    throw new Error("sentence must be one non-blank line");
  }
}

checkSentence(SENTENCE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE + "\n", "utf8");
