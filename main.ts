import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final version: the breakup lands on one specific, mechanical grievance
// that is true about toasters and owners — the owner scrapes the crumb
// tray with a fork — and the punchline is the toaster's own verb, popping.
const entry =
  "Every morning I hold my lever down and get warm for you, and you thank me by scraping my crumb tray with a fork. I'm done — this toaster is popping out.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
