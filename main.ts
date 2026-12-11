// Restart Required to Update: The Honest One-Line Popup
// Writes the single entry line to /output/entry.txt (OUTPUT_DIR overrides
// the directory for local verification runs).
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Restart required to install updates. Yes, now — with 40 unsaved tabs and a form you refuse to fill a third time. 'Remind me tomorrow' was never a real button; we just liked watching you hope.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);

console.log(`wrote ${line.length} chars to ${outPath}`);
