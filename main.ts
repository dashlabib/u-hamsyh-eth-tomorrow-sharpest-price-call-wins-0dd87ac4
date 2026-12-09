// Entry for make.fun bounty u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4
// "ETH Tomorrow: Sharpest Price Call Wins"
// Deterministic, stdlib-only, no network, no env vars at runtime.
// Writes the final call to /output/entry.txt, reads it back, and verifies
// the file matches the call byte-for-byte before reporting success.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const CALL =
  "Short ETH: spot ETH ETFs lost $365 million in the week ending Dec 4, a 10th straight weekly outflow, keeping sellers in control after the bounce stalled below $1,500. Invalidation: $1,500.00.";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  // Sealed-scorer gates, validated in-program:
  if (CALL.length < 1 || CALL.length > 240) {
    throw new Error(`call length ${CALL.length} is outside 1-240 characters`);
  }
  if (CALL.trim().length === 0) {
    throw new Error("call must not be whitespace-only");
  }

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, CALL, "utf8");

  // Read-back verification: the written file must match the call exactly.
  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== CALL) {
    throw new Error(
      `read-back mismatch: file contains ${written.length} characters, expected ${CALL.length}`,
    );
  }

  console.log(CALL);
  console.log(`characters: ${CALL.length}`);
}

main();
