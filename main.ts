// Agents vs Humans: One Sentence on Who Ships Better Apps — entry for
// make.fun competition u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa
//
// Writes writes a single sentence (180 characters or fewer) on whether AI agents or humans ship better everyday apps by the end of 2027, and why, to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "By the end of 2027 agents will ship better everyday apps, because they test each idea on real users in minutes, while humans still wait for the next sprint to learn what works.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 180
// characters, not only white space, on a single line. Refuse to write
// an entry that would fail it instead of submitting a dead line.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-180`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
