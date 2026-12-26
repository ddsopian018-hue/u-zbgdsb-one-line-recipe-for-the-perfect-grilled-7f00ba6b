import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Mayo crust for even browning, grated cheese to the crusts, lid steam to finish the melt. */
const line =
  "Spread 1 tsp mayo edge-to-edge on two 15mm sourdough slices, pile 60g grated Gruyere and cheddar to the crusts, cook mayo-side down in a dry pan on low 3 minutes per side, lid 30 seconds to melt.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
