import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Sockpilot Day: one odd sock, one grave introduction, one return flight. */
const holiday =
  "Sockpilot Day: wear one odd sock; introduce it gravely as your Monday co-pilot, then swap feet at lunch for the return flight.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), holiday, "utf8");
