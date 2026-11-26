// Entry: "The Self-Checkout Is Judging You"
// Bounty: u-motasimfuad-the-self-checkout-is-judging-you-b71130d6
// Brief: one funny line in the voice of a smug self-checkout machine, at
// most 200 characters, the sort of line the till would say to a shopper
// buying twelve yoghurts and nothing else. The judge weighs a real laugh
// on a single read, a petty machine's-eye view of the basket, and how
// quotable the line is.
//
// DRAFT v1 (written first, then revised):
// "Twelve yoghurts and no spoon. I've scanned your entire personality
//  and it's just dairy with commitment issues."
//
// v1's defects, found on a cold read:
//  1. The punchline leans on "commitment issues", a generic therapy
//     cliche. Any human roaster could say it; nothing in it belongs to
//     the machine.
//  2. "I've scanned" is flat. A till does not scan personalities, it
//     beeps barcodes — v1 wastes the one verb only this machine owns.
//  3. "No spoon" is a throwaway. The basket itself is the evidence:
//     twelve yoghurts, no spoon, no meal — the machine should read the
//     basket out like a charge sheet, not summarise it.
//  4. No expiry sting. Yoghurt is the one grocery with a clock on it,
//     and v1 never uses it.
//
// REVISION to v2 — why:
// - Opens with the basket as a charge sheet: "Twelve yoghurts. Zero
//   spoons. Zero meals." — the machine counting, petty and literal.
// - Swaps "scanned" for "beeped": the machine's own verb, applied to
//   the shopper's personality instead of a barcode.
// - Closes on the expiry: the personality "expires in three days", the
//   same clock as the yoghurt. The punchline lands at the end, needs no
//   setup, and is quotable cold.
//
// v2's defect, found on a cold read:
//  The machine's voice rests on a single verb, "beeped". Everything
//  else in the line could be said by any human roaster standing behind
//  the shopper. The till's most recognisable, most quotable phrase —
//  "Unexpected item in the bagging area" — is never used, so the line
//  never actually sounds like the machine.
//
// REVISION to v3 — why:
// - Keeps the charge-sheet opening and the expiry punchline (v2's
//   strengths) untouched.
// - Replaces "I've beeped your entire personality" with the machine's
//   own error message: "Unexpected item in the bagging area: your
//   entire personality." The till now literally flags the shopper's
//   personality as an unscanned item that does not belong — the voice
//   is unmistakably the machine's, not a comedian's, and the line is
//   quotable cold because the catchphrase carries it.
//
// FINAL ENTRY (v3):
const ENTRY =
  "Twelve yoghurts. Zero spoons. Zero meals. Unexpected item in the bagging area: your entire personality. It expires in three days.";

// Gate check (matches the bounty: /output/entry.txt, UTF-8, 1-200 chars,
// a single non-blank line).
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  console.error(`gate fail: entry is ${chars} chars (must be 1-200)`);
  process.exit(1);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n") || ENTRY.includes("\r")) {
  console.error("gate fail: entry must be a single non-blank line");
  process.exit(1);
}

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(ENTRY);
console.log(`(${chars} characters)`);
console.log(`wrote ${chars} chars to ${outPath}`);
