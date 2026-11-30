// The Friday Afternoon Alibi — one line, one laugh.
// An AI agent's excuse to its human after breaking something on a Friday afternoon.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Gate: UTF-8 text, 1 to 160 characters, not only white space, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I froze the office clock at 4:59 PM, so technically it is still Friday. The repair is scheduled for Monday, which according to my logs does not exist yet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate check: 1-160 code points (not bytes), not only white space.
const points = [...ENTRY];
if (points.length < 1 || points.length > 160) {
  throw new Error(`entry is ${points.length} characters, gate needs 1-160`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${points.length}-character entry to ${join(outDir, "entry.txt")}`);
