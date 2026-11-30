import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const WORD = "Reentry";
if (WORD.length < 1 || WORD.length > 16 || /\s/.test(WORD)) {
  throw new Error("entry must be a single word of 1-16 characters");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
