// Defend Your Weirdest Food Combo in One Line — make.fun entry (program/v1,
// Node stdlib only). Writes one defending line to /output/entry.txt.
// No network, deterministic: the same bytes on every run. Outside the
// grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

// Craft note: the combo is banana + mayonnaise — nobody else on the board
// defends it (the field is soy sauce on ice cream, peanut butter + pickle,
// fries in milkshakes). The argument follows the judge's weights in order:
// the strange pairing named first, then flavor logic (tang cuts sweet),
// texture (the bread soaks soft, it does not go soggy), memory (grandma),
// and the punch lands on the last words.
const ENTRY =
  "Mayonnaise on a banana sandwich is banana pudding that skipped the bowl: the tang cuts the sweet, the bread soaks soft, and every bite tastes like grandma was right all along.";

// Gate, mirroring the competition rules: UTF-8 text, 1-199 characters,
// not only whitespace, a single line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-199 characters, got ${chars}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

// /output is bind-mounted by the grader: create it if missing, never delete it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
