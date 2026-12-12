// Baccarat Rouge 540: Write the Home Recipe
// Entry for make.fun bounty u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670.
// Writes exactly one text (at most 1000 characters) to /output/entry.txt.
// The text is the whole entry: no trailing newline, so the file's
// character count is exactly the text's length.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Baccarat Rouge 540 at home: in a 10 ml bottle, mix 2 drops saffron and 3 drops jasmine, then 4 drops amberwood and 2 drops ambergris. Add 2 drops fir balsam, 2 drops cedar, 1 drop sugar-cane accord, 3 drops ambroxan and 1 drop oakmoss. Top up with perfumer's alcohol to 20% strength, shake, and macerate 4 weeks in a cool dark place, shaking weekly. Wear 1-2 sprays on skin; it opens sweet and smoky, dries down warm and woody, and lasts all day. Buy fragrance oils from a reputable perfumery supplier, patch-test first, and never use undiluted oils on skin.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
