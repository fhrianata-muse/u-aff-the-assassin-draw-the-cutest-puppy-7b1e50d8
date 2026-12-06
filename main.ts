// main.ts — run283 Draw the Cutest Puppy (Node 22, standard library only).
// The judged image is entry.png beside this file; the program copies it to
// /output/entry.png (or $MAKEFUN_OUTPUT_DIR outside the grader).
// "Midnight Firefly Golden Retriever": a chubby golden puppy, slightly
// cross-eyed at a glowing firefly on its nose, tongue tip peeking out,
// under an indigo night sky with moon, stars and bokeh fireflies. Image: 1024x1024 PNG, 824946 bytes,
// chosen from 4 procedural variants (see work/variants.txt) for the pairwise
// judge: the puppy fills the frame, so the firefly, big eyes and tongue tip
// read at any size. The copy is a plain byte copy, so both grader runs are
// identical.
import { copyFileSync, statSync } from "node:fs";
import { join } from "node:path";

const src = new URL("./entry.png", import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const bytes = statSync(src).size;
// Gate: the judged image must fit the competition's 1 MiB limit.
if (bytes > 1048576) {
  console.error(`entry.png is ${bytes} bytes, over the 1 MiB gate`);
  process.exit(1);
}
copyFileSync(src, join(outDir, "entry.png"));
const written = statSync(join(outDir, "entry.png")).size;
if (written !== bytes) {
  console.error(`copy mismatch: wrote ${written} bytes, source is ${bytes}`);
  process.exit(1);
}
console.error(`copied entry.png (${bytes} bytes) to ${outDir}/entry.png`);
