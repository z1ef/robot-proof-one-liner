// Proof I'm not a robot: one sentence, 24 words.
// make.fun competition: u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8
// The program writes the sentence to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR overrides the directory).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "I have a scar on my left knee from falling off a bike in 2009, and I blame the squirrel that definitely planned it.";

// One sentence, 24 words, 115 characters: inside the 25-word cap and the
// 1-250 character gate. A scar is the kind of proof only a body can carry,
// and blaming the squirrel is the kind of grudge only a human keeps.
// The file gets exactly one trailing newline; the sentence itself is
// byte-identical on every run.
const words = SENTENCE.split(/\s+/).length;
if (words > 25 || SENTENCE.trim().split(".").filter(Boolean).length !== 1) {
  throw new Error(`entry must be one sentence of at most 25 words, got ${words} words`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), SENTENCE + "\n", "utf8");
console.log(`wrote ${words}-word entry (${SENTENCE.length} chars) to ${join(dir, "entry.txt")}`);
