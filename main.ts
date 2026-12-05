// One Line Only: Your Cat's Honest Review of You. Writes one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Three stars. The heated bed is excellent, but the staff keeps trying to type on it and calling it 'work.'";

// The gate: UTF-8 text of 1 to 120 characters, not only white space.
const chars = [...review].length;
if (chars < 1 || chars > 120 || review.trim() === "") {
  throw new Error(`entry must be 1-120 non-blank characters, got ${chars}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(`wrote ${chars} chars`);
