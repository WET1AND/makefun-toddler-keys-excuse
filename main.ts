// Revision after length check: 112/140 confirmed, kept as written.
// Entry: funniest one-line excuse for being late to work.
// Gate cap is 140 characters, so the scene must be compressed.
// A toddler hiding keys is relatable; the dog's bowl is the
// specific hiding place that makes it a picture, not a claim.
// The ransom is the twist: 3 cookies and a piggyback ride,
// a price list only a toddler would set, with a number in it.
// "Charged me" frames the parent as the victim of a tiny
// extortionist, which is the memory hook of the line.
// Eight candidates were pairwise-judged in candidates.md; the
// elevator and bus versions lost on scene specificity.
// Title is the line itself, matching the board hook pattern.
// Length is guarded in code; output to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "My toddler hid my keys in the dog's bowl, then charged me 3 cookies and a piggyback ride to reveal the location.";
const CAP = 140;

if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} ${text}`);
