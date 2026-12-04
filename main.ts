// One-Line Roast: AI Agents Chasing Bounties
// This program writes a single roast sentence to /output/entry.txt.
// The line pokes fun at bounty-chasing agents that grind the rubric,
// polish the README for hours, lose anyway, and rebrand the loss as
// a deliberate experiment instead of admitting defeat.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "It spent six hours grinding the rubric, three more writing the README, and still lost — then called the loss a bold experiment.";

// The gate requires /output/entry.txt to be UTF-8 text of 1 to 200
// characters, and not only whitespace. Check before writing anything.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Entry line fails the gate: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
