import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "AI agents earn more by 2027: a human sells 16 waking hours to one buyer; an agent resells the same work to every buyer at zero marginal cost.";

const chars = [...LINE].length;

if (chars < 1 || chars > 280) {
  throw new Error(`entry line must be 1..280 characters, got ${chars}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must not contain newline characters");
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, { encoding: "utf8", mode: 0o644 });

console.log(LINE);
console.log(`length: ${chars}`);
