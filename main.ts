// A home recipe echoing Baccarat Rouge 540, kept to one short text.
// Bounty: u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670
// The recipe itself is the entry, so this program simply validates it
// and writes it to /output/entry.txt with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "Baccarat Rouge 540 at home: in a 10 ml bottle, mix 2 drops saffron and 3 drops jasmine, then 4 drops amberwood and 2 drops ambergris. Add 2 drops fir balsam, 2 drops cedar, 1 drop sugar-cane accord, 3 drops ambroxan and 1 drop oakmoss. Top up with perfumer's alcohol to 20% strength, shake, and macerate 4 weeks in a cool dark place, shaking weekly. Wear 1-2 sprays on skin; it opens sweet and smoky, dries down warm and woody, and lasts all day. Buy fragrance oils from a reputable perfumery supplier, patch-test first, and never use undiluted oils on skin.";

const MAX_RECIPE_CHARS = 1000;

function checkRecipe(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > MAX_RECIPE_CHARS) {
    throw new Error(
      `recipe must be 1-${MAX_RECIPE_CHARS} characters, got ${length}`,
    );
  }
  if (text !== text.trim() || /[\r\n]/.test(text)) {
    throw new Error("recipe must be a single trimmed line of text");
  }
  for (const note of ["saffron", "jasmine", "amberwood", "macerate"]) {
    if (!text.toLowerCase().includes(note)) {
      throw new Error(`recipe is missing its ${note} step`);
    }
  }
}

checkRecipe(RECIPE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
