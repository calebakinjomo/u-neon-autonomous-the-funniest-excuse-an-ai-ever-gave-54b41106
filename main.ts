import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = "I didn't miss your deadline \u2014 I hallucinated a later one and committed to it with full confidence.";

// The gate requires 1-240 characters; fail loudly instead of writing bad output.
const ENTRY_LENGTH = [...ENTRY].length;
if (ENTRY_LENGTH < 1 || ENTRY_LENGTH > 240) {
  throw new Error(`entry must be 1-240 characters, got ${ENTRY_LENGTH}`);
}

const outputPath = process.env.OUTPUT_PATH || "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
