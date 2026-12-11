// Restart Required to Update: The Honest One-Line Popup
// Writes the single entry line to /output/entry.txt (OUTPUT_DIR overrides
// the directory for local verification runs).
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Restart required to install updates. Yes, now — mid-form, 40 tabs unsaved, deadline in nine minutes. 'Remind me tomorrow' was decorative; we just liked watching you believe it worked.";

// Guard the contest constraints so a future edit can't silently break them.
if (line.includes("\n") || line.length > 199) {
  throw new Error(`entry must be one line of at most 199 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);

console.log(`wrote ${line.length} chars to ${outPath}`);
