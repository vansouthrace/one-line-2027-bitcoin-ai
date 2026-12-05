// One Line, 2027: The Bold Bitcoin and AI Call
// Writes a single bold, checkable prediction about Bitcoin and AI in 2027
// to /output/entry.txt. Deterministic, stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "On July 4, 2027, Bitcoin tops $500,000 as an AI-run fund buys more BTC in one day than every human ETF combined.";

// The gate requires 1-180 chars, a single line, and the prediction to name
// Bitcoin, AI and 2027 together. Fail loudly instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry is ${LINE.length} chars, must be 1-180`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry must be exactly one line with no surrounding whitespace");
}
for (const required of ["Bitcoin", "AI", "2027"]) {
  if (!LINE.includes(required)) {
    throw new Error(`entry must name ${required}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length}-char entry to /output/entry.txt`);
