// The Midnight Toast Recipe Contest — entry program.
//
// Writes one short toast recipe to $MAKEFUN_OUTPUT_DIR/entry.txt. The
// output is deterministic: the same recipe is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe. One thick slice of white bread and four ordinary pantry
// ingredients — butter, honey, chilli flakes, flaky salt. The twist is
// sweet heat at midnight: honey and chilli on hot buttered toast, with
// salt to finish. That hits the judge's order: a genuine toast recipe
// kept to one slice and four staples, mouthwatering (the honey melting
// into the crumb, the slow tingle), inventive (sweet heat, not the
// usual jam), beginner-friendly (three minutes, no equipment), and
// complete enough to actually come out right.
const RECIPE =
  "Midnight Honey-Chilli Toast. Toast one thick slice of white bread until golden and crisp at the edges. Butter it generously while hot so it melts into the crumb. Drizzle over a teaspoon of honey, scatter a pinch of chilli flakes, and finish with a pinch of flaky salt. Sweet, salty and warm, with a slow tingle that builds at the back of the throat. Ready in three minutes, gone in one.";

// The gate allows 1 to 600 characters; refuse to write anything
// outside it so a bad recipe can never reach the judge.
if (RECIPE.length < 1 || RECIPE.length > 600) {
  throw new Error(`recipe is ${RECIPE.length} chars, outside the 1-600 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} chars to ${outPath}`);
