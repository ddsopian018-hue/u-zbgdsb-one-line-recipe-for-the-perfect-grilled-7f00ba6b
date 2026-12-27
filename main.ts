import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Parmesan frico skirt: a ring of grated cheese in the skillet fuses to the sandwich as a lacy crisp halo. */
const line =
  "Butter two 12mm brioche slices, fill with 70g shredded fontina and aged cheddar, press into a 160°C skillet ringed with 20g grated Parmesan; 2½ minutes per side fuses a lacy, shattering cheese skirt.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
