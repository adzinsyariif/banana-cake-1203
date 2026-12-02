import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `One-Pound Banana Cake
Need: 1 lb (454 g) flour, 1 lb (454 g) soft butter, 1 lb (454 g) caster sugar, 1 lb (454 g) eggs shelled (~8 medium), 1 lb (454 g) very ripe bananas peeled (black-spotted). Plus 2 tsp baking powder, pinch salt, 1 tsp vanilla.
Heat oven 175C (350F). Grease+line 23 cm round tin.
1 Cream butter+sugar 3-4 min till pale.
2 Beat eggs in one by one.
3 Fork-mash bananas, fold in with vanilla.
4 Fold in flour, baking powder, salt till just mixed.
5 Level in tin. Bake 60-70 min till golden, risen, springs back, skewer clean. Cool 15 min, turn out.
Golden tender crumb, damp for days; warm butter-banana aroma, jammy banana every bite.
Variations: A) Spiced walnut: 1 tsp cinnamon + 100 g walnuts, demerara top. B) Chocolate marble: swirl 100 g melted dark chocolate through half batter.
Tips: 1) Moist: stop when flour streaks vanish; overmixing dries. 2) Even rise: room-temp eggs, level batter; cold eggs curdle. 3) Flavour: black-spotted bananas only - pale fruit bakes bland.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
