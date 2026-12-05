// One Line to Your Past Self Before That Trade — v3 final
// Final-decision thinking: v1 (2 a.m. 20x long, liquidates 3:12) vs v2
// (panic sell $92 -> $141). v1 wins on the judge's own order. Criterion 2,
// sharpest stop: a liquidation timestamp is a hard deadline — past-me
// closes the tab the second he believes 3:12 is real, while a future
// price rarely stops a seller mid-panic. Criterion 3, painfully true:
// v1 is a double loss (liquidated AND the pump happens without you),
// v2 only a single regret. Criterion 4, specificity: v1's moment —
// half-asleep leverage at 2 a.m. — is a sharper, more distinctive scene
// than the generic panic sell half the field will write. One polish over
// v1: the missed pump now carries its own number, "40%", so the sting is
// measured, not vague — three numbers total (20x, 3:12, 40%), each doing
// different work: the gamble, the death, the missed reward.
// Writes the exact entry text to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Don't open that 20x SOL long at 2 a.m. — it liquidates at 3:12, and SOL pumps 40% the next morning without you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
