// Placard from 3026 — one-liner entry.
// Writes a single museum wall-card sentence to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). No network, no inputs, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sourdough starter, circa 2026, a living flour culture recovered from refrigerator jars and fed weekly; when holidays left it unfed and it died, households mourned it under its personal name.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Gate: entry.txt must be 1-280 UTF-8 characters, not only whitespace.
// Write the line exactly, with no trailing newline, so the file content
// is the line itself and nothing else.
const chars = [...LINE].length;
if (chars < 1 || chars > 280 || LINE.trim().length === 0) {
  throw new Error(`entry length ${chars} is outside the 1-280 gate`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
