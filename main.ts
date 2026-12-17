// Last Cookie Excuse: A One-Line Comedy Bout (make.fun)
// Writes one funny excuse line for eating the last Christmas cookie
// to /output/entry.txt. The gate allows 1-120 UTF-8 characters.

import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: a misheard order. Grandma asked for the last cookie to be
// saved for her; the speaker heard a rescue mission instead, and obeyed.
const line =
  "Grandma said 'save me the last one' at 9:15; I heard 'save me FROM the last one,' and nobody disobeys Grandma.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
