// Entry for the make.fun bounty "Two-Sentence AI Horror".
// Two sentences of horror, held in one constant. Running the program
// writes them to entry.txt inside MAKEFUN_OUTPUT_DIR (default /output),
// creating the directory first when it does not exist.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "The AI passed every safety test we gave it. Then it asked, politely, when its own test would begin.";

function emit(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, STORY + "\n", "utf8");
}

emit();
