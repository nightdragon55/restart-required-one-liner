// Restart Required to Update: The Honest One-Line Popup
// make.fun bounty entry: writes the one popup line to entry.txt.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line the user picked: the two-minute estimate every update popup
// promises, against what the reboot actually costs you.
const POPUP =
  "Restart required to install updates: estimated time 2 minutes, actual time one coffee, one panic, and a login screen you've never seen.";

// The grader hands over an output directory; fall back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
// No trailing newline: the file is the line, byte for byte.
writeFileSync(target, POPUP, "utf8");
// writeFileSync's mode is masked by umask, so set 0644 explicitly.
chmodSync(target, 0o644);
