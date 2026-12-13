// The Coco Mademoiselle Copycat Perfume Recipe Contest — an original
// inspired-by DIY recipe from the public notes: Sicilian orange and
// bergamot on top, rose/jasmine/lychee in the heart, patchouli, vetiver,
// vanilla and white musk at the base.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "Mademoiselle, Bottled at Home (10 ml spray)",
  "You need: a 10 ml glass spray bottle, 8 ml perfumer's alcohol (or 190-proof vodka), a pipette, and fragrance/essential oils below.",
  "1. Base first: patchouli 4 drops, vetiver 2, vanilla 3, white musk 3.",
  "2. Heart: rose 5 drops, jasmine 4, lychee 2.",
  "3. Top: Sicilian orange 6 drops, bergamot 5 — but hold back 2 drops of each.",
  "4. Cap, shake 20 seconds, rest in a dark cupboard 48 hours, shaking once a day.",
  "5. My twist: add the held-back citrus last, right before first wear, so the opening stays bright instead of fading into the base. Shake, patch-test on your wrist, and spray once — this little bottle punches above its size.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
