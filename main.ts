// The One-Liner Room: Funniest Programmer Joke — v1.
//
// Six hours of debugging, one typo, and a résumé update. The joke runs in
// three beats: the grind, the anticlimax, then the last few words turn the
// whole thing into a self-own. Nothing here explains itself; the punchline
// lands cold, the way a programmer would actually tell it at their desk.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry itself: a single line, 99 characters, no trailing newline.
const JOKE =
  "I spent six hours debugging. The bug was a typo. I have updated my résumé to say 'detail-oriented'.";

const LIMIT = 140;

function fail(message: string): never {
  throw new Error(message);
}

const size = [...JOKE].length;
if (size < 1) {
  fail("joke must not be empty");
}
if (size > LIMIT) {
  fail(`joke is ${size} characters, over the ${LIMIT} limit`);
}
if (JOKE !== JOKE.trim()) {
  fail("joke must not start or end with whitespace");
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  fail("joke must be a single line");
}
// The gate reads plain UTF-8 text: no control characters may hide in it.
if (/[\u0000-\u001f\u007f]/.test(JOKE)) {
  fail("joke must not contain control characters");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
console.log(`wrote entry.txt (${size} characters)`);
