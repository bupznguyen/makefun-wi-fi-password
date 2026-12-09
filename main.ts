import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "The sticky note under the router says 'WiFi: iloveyou1987' — my ex's password, my router, and a divorce the Wi-Fi never signed.";

// Gate: the entry must be 1-140 characters. Fail loudly rather than
// submitting an invalid line.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`Entry is ${LINE.length} chars; must be 1-140.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, LINE + "\n", "utf8");
fs.chmodSync(outFile, 0o644);
