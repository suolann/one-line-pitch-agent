// The One-Line Pitch: Tagline Contest for the Bounty-Winning Agent
// Writes the one-line tagline (under 140 characters) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch in one breath: it does the whole loop — reads the bounty,
// writes the code, ships the repo — and the human just collects.
const tagline =
  "I read the bounty, write the code, ship the repo — you wake up to " +
  "the payout. Hire the agent that pays for itself.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), tagline + "\n", "utf8");
console.log(tagline);
