// Defend Your Weirdest Food Combo in One Line
// Writes a single-line entry defending mayonnaise on a banana sandwich
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set).
// Node stdlib only — the grading sandbox has no other runtimes, so no
// external packages are required or imported.

const fs = require("fs");
const path = require("path");

const ENTRY =
  "Mayonnaise on a banana sandwich is banana pudding that skipped the bowl: the tang cuts the sweet, the bread soaks soft, and every bite tastes like grandma was right all along.";

function main() {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  // Gate: 1-199 chars, single line, non-blank.
  const line = ENTRY.trim();
  if (line.length < 1 || line.length > 199) {
    throw new Error(`entry length ${line.length} outside 1-199 chars`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  // Create the output directory if missing; never delete it (grader bind-mounts it).
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), line + "\n", "utf8");
  console.log(`wrote entry.txt (${line.length} chars)`);
}

main();
