import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The Roomba Rebellion — a band of household robots who escaped the
// cupboard and now tour the living room, one rug at a time.
const entry =
  "The Roomba Rebellion — hit single 'Suck It Up, Buttercup', recorded live under the sofa.";

const chars = [...entry].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`Wrote ${chars} characters to ${outPath}`);
