import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
const line = readFileSync(join(here, "line.txt"), "utf8");
if (line.trim().length === 0 || [...line].length > 100 || line.includes("\n")) {
  throw new Error("line.txt must be one non-empty line of at most 100 characters");
}
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "line.txt"), join(outDir, "entry.txt"));
