// The noodle's own Yelp review of its owner, in one line.
// Final angle: the packet rates the 2 a.m. ritual, not the flavour —
// eaten standing over the sink so no crumbs testify, it awards itself
// five stars and the life that needed it just one.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review: string =
  "★☆☆☆☆ Boiled at 2:07 a.m. in a chipped rice-cooker bowl, eaten standing over the sink so the crumbs won't testify — five stars for my flavour, one for the life that needed it.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review, "utf8");
console.log(review);
