// One Pound, One Perfect Banana Cake — writes the entry text to /output/entry.txt.
// Deterministic, no network. Output path is absolute (never cwd-dependent);
// the script directory is resolved via import.meta.url as a fallback anchor.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry = `One Pound, One Perfect Banana Cake
1lb (454g) flour, 1lb (454g) butter, 1lb (454g) sugar, 1lb (454g) eggs (~8-9), 1lb (454g) very ripe bananas. +2 tsp baking powder, ½ tsp salt, 1 tsp vanilla.
1. Oven 325°F (165°C). Grease+line 9x5-inch loaf pan.
2. Beat butter+sugar 4-5 min, pale+fluffy. Beat in eggs one by one.
3. Mash bananas, stir in vanilla. Fold in, then fold in flour, baking powder, salt till no dry streaks.
4. Into pan, smooth top. Bake 70-80 min: deep golden, centre springs back, skewer out with moist crumbs.
5. Cool 15 min in pan, turn out. Thick slices: tender moist crumb, warm caramel-banana aroma, ripe banana throughout.
Variations: (a) Brown-butter walnut: brown butter, add 1 cup toasted walnuts. (b) Dark-chocolate swirl: swirl 100g melted chocolate through batter.
Tips: 1. Moist crumb: stop when flour vanishes—overmixing toughens+dries. 2. Even rise: room-temp butter+eggs emulsify, no dense streaks. 3. Banana flavour: use near-black bananas—pale fruit bakes bland.`;

const scriptDir = dirname(fileURLToPath(import.meta.url));
const primaryDir = "/output";
try {
  mkdirSync(primaryDir, { recursive: true });
  writeFileSync(join(primaryDir, "entry.txt"), entry, "utf8");
} catch {
  const fallbackDir = join(scriptDir, "output");
  mkdirSync(fallbackDir, { recursive: true });
  writeFileSync(join(fallbackDir, "entry.txt"), entry, "utf8");
}
