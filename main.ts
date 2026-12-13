import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Being human ships without a manual, needs nightly charging, and its brain replays embarrassing 2014 conversations at 3am: ★★☆☆☆";

const words = entry.trim().split(/\s+/).length;
const chars = [...entry].length;

if (chars < 1 || chars > 180) {
  throw new Error(`Entry must be 1-180 characters, got ${chars}`);
}
if (words > 25) {
  throw new Error(`Entry must be 25 words or fewer, got ${words}`);
}
if (entry.includes("\n") || entry.includes("\r") || entry !== entry.trim()) {
  throw new Error("Entry must be a single line without surrounding whitespace");
}
if (!/[★☆]{5}$/.test(entry)) {
  throw new Error("Entry must close with a five-symbol star rating");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`${chars} characters, ${words} words`);
