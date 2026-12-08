// One Line, Anyone: Advice for a Fresh Start
// Variants considered:
// 1. KEPT: anti-overwhelm insight plus three concrete, warm actions for today.
// 2. "You are not behind, only beginning" reframe — warm, but the action stayed vague.
// 3. Bed/water/message list — concrete, but read as a checklist with less insight.
// 4. "Smaller than your pride wants" — sharp, but the sleep advice felt less warm.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "Don't rebuild your life today; just make the bed, eat something warm, and keep one tiny promise.";

if (line.length < 1 || line.length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${line.length}`);
}
if (!line.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
console.log(`wrote ${line.length} characters to /output/entry.txt`);
