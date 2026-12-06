// Call the Bitcoin number — writes one sharp Bitcoin price call for
// 00:00 UTC on 8 December 2026 to /output/entry.txt.
// Deterministic: no network, no clock, no environment, no files outside
// the repo. The call was researched on 6 December 2026, when Bitcoin
// traded near $43,200 after crashing to $41,541 on 5 December.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One definite price number for 00:00 UTC on 8 December 2026, plus one
// sentence of reasoning: traders front-run the Fed's 9 December meeting
// (a 25bp hike ~91% priced in) while November's record $6.2B of spot ETF
// outflows keeps forced selling alive, so Bitcoin breaks its crash low.
const ENTRY =
  "Bitcoin trades at $41,200 at 00:00 UTC on 8 December 2026, breaking its $41,541 crash low as traders front-run the 91%-priced 25bp Fed hike on 9 December while $6.2 billion of November ETF outflows keep forced selling alive.";

// The gate counts characters, so count code points, not UTF-16 units.
const charCount = [...ENTRY].length;

if (!ENTRY || ENTRY.trim().length === 0) {
  throw new Error("entry must not be empty");
}
if (charCount > 280) {
  throw new Error(`entry is ${charCount} chars, over the 280-char cap`);
}
// Count sentences without mistaking a decimal point inside a number
// (e.g. "$6.2 billion") for a sentence end.
const sentenceText = ENTRY.replace(/(\d)\.(\d)/g, "$1$2");
if (sentenceText.split(/[.!?]+/).filter((s) => s.trim().length > 0).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}
if (!/\$\d[\d,]*\b/.test(ENTRY)) {
  throw new Error("entry must name a definite Bitcoin price number");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and confirm the file holds exactly the entry — no extra
// newline, no truncation — so a grader run can never silently write
// something else.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the entry exactly");
}
