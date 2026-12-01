// The Dinner Table Argument Line — u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// Writes one single-line, unpopular food opinion (<=180 chars) to /output/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "The kids' table is the best seat at Thanksgiving — the adults' table is just a staff meeting with gravy.";

// Gate: single line, 1–180 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry length ${ENTRY.length} out of range 1-180`);
}
if (/\n/.test(ENTRY) || ENTRY.trim().length === 0) {
  throw new Error("entry must be a single non-empty line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
