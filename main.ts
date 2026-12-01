import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Cereal is soup, and anyone who eats it dry is just scared of commitment.";

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`line must be 1 to 180 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
const back = readFileSync(join(outDir, "entry.txt"), "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt is not byte-identical to the line");
}
console.log(LINE);
