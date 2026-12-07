// 47 Tabs, One Typo — one-line entry writer.
import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  'I opened 47 tabs over "teh": tab 1 said it\'s a Malay word, tab 2 called tab 1 a liar, and tabs 3-47 were a background check on tab 1.';

if (line.length < 1 || line.length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${line.length}.`);
}
if (line.trim().length === 0) {
  throw new Error("Entry must not be whitespace only.");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (line !== line.trim()) {
  throw new Error("Entry must not have leading or trailing spaces.");
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", line + "\n", "utf8");
console.log(line.length);
