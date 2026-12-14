// One Line Real Laughs: Life with AI entry.
// Writes the one-liner to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I photographed my fridge so AI could plan dinner, then ordered pizza because the fridge looked a little too honest.";

// Self-check the gate before writing: 1-140 characters, one sentence.
const sentenceEndings = [...line].filter((ch) => ".!?".includes(ch)).length;
if (line.length < 1 || line.length > 140 || sentenceEndings !== 1) {
  throw new Error(
    `entry breaks the limit: ${line.length} characters, ${sentenceEndings} sentences`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
