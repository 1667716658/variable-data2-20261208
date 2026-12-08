// data2 one-liner entry, written for the make.fun bounty.
// Emits exactly one sentence to entry.txt under the output directory.
import { mkdirSync as makeDir, writeFileSync as writeText } from "node:fs";
import { join as joinPath } from "node:path";

const sentence =
  "Every variable is data2 now, because data was the placeholder we swore we would rename before anyone noticed.";
const limit = 200;
if (sentence.length > limit) {
  throw new Error("sentence exceeds " + limit + " characters: " + sentence.length);
}
const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";
makeDir(destination, { recursive: true });
writeText(joinPath(destination, "entry.txt"), sentence + "\n", "utf8");
process.stdout.write(sentence + "\n");
