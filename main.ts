import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "HOOK0-2s:06:00 alarm,wallet+$X 'AI farmed overnight-except 03:30'(what broke?).CAPTION word-by-word,low,bold white,yellow $/time,<=3w. 2-12 02/03:30/05,12 rehook'it broke',12-24 fix,24-28 balance,28-30'Beat $X tomorrow?'>alarm. Flow9:16,11Labs1.1x,CapCut.Reuse alarm/font/stamps.";

if (entry.length > 280) {
  throw new Error(`entry exceeds 280 characters: ${entry.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
