// SOL Tomorrow — rebuild (r2), 5 Dec 2026.
// Deterministic, Node stdlib only, no network at runtime.
// Writes the price call to $MAKEFUN_OUTPUT_DIR/entry.txt and enforces the gate in code.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "SOL $56.70 at 21:00 WIB, 5 Dec 2026 — two-day crash $70.54 to $55.03 (-22%, -16.3% in 24h) broke $60 with no bounce, and momentum points to a retest of the $55.03 low, with the call just above it. Wrong if SOL reclaims $60.00 on volume.";

const CALLED_PRICE = 56.7;
const INVALIDATION_LEVEL = 60.0;

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function sentenceCount(text: string): number {
  // A sentence ends on . ! ? followed by whitespace or end of string,
  // so decimals like $56.70 do not split a sentence.
  const ends = text.match(/[.!?](\s|$)/g);
  return ends ? ends.length : 0;
}

function priceTarget(text: string): number | null {
  const m = text.match(/\$([\d,]+(?:\.\d+)?)/);
  return m ? Number(m[1].replace(/,/g, "")) : null;
}

function checkGate(text: string): void {
  if (text.length < 1 || text.length > 300) {
    throw new Error(`gate: entry must be 1-300 chars, got ${text.length}`);
  }
  const price = priceTarget(text);
  if (price === null || price !== CALLED_PRICE) {
    throw new Error(`gate: expected called price $${CALLED_PRICE}, got ${price}`);
  }
  const sentences = sentenceCount(text);
  if (sentences < 1 || sentences > 2) {
    throw new Error(`gate: entry must be 1-2 sentences, got ${sentences}`);
  }
  if (!/21:00 WIB/.test(text) || !/5 Dec 2026/.test(text)) {
    throw new Error("gate: target hour/date (21:00 WIB, 5 Dec 2026) missing");
  }
  if (!/Wrong if SOL reclaims \$[\d,]+(\.\d+)? on volume/.test(text)) {
    throw new Error('gate: "Wrong if" invalidation clause missing');
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  checkGate(CALL);
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, CALL, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== CALL) throw new Error("read-back mismatch");
  console.log(
    `wrote entry.txt: ${CALL.length} chars, ${wordCount(CALL)} words, ${sentenceCount(CALL)} sentences, called price $${CALLED_PRICE}, invalidation $${INVALIDATION_LEVEL}`
  );
}

main();
