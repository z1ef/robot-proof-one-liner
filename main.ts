// Not-a-robot proof: one human sentence, written to /output/entry.txt.
// A scar, a bike crash, and one squirrel with a suspicious amount of planning.

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The proof itself: a memory no model would bother inventing.
const proof =
  "I have a scar on my left knee from a 2009 bike crash, " +
  "and I still blame the squirrel that definitely planned it.";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, proof, "utf8");
