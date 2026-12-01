// The Monday Excuse Line — make.fun bounty u-kiencx-the-monday-excuse-line-14aa6357
// Entry: "My alarm and I had a disagreement; it rang, I negotiated, and we settled on Thursday."
// Entry length: 85 characters (gate: 1–160 characters).
// Deterministic: no input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My alarm and I had a disagreement; it rang, I negotiated, and we settled on Thursday.";

// Gate: entry.txt must be 1-MAX_CHARS characters, not only whitespace.
const MAX_CHARS = 160;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`ENTRY must be 1–${MAX_CHARS} characters, got ${ENTRY.length}`);
}
if (!ENTRY.trim()) {
  throw new Error("ENTRY must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
