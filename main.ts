// Christmas Day Bitcoin Call — deterministic entry writer.
// Writes one fixed, offline analysis of Bitcoin to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR when set). Node 22+ standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin trades near $47,500 on 7 December, up from a $40,800 low on 5 December after a 23% fall, its worst week since June 2022, and 63% below its $126,080 all-time high. " +
  "US spot ETFs lost $1.4bn in December's first four sessions and $6.2bn in November, a record month; BlackRock's IBIT shed $1.1bn in December. " +
  "Cumulative ETF inflows since January 2024 still total $49.5bn, and the April 2024 halving cut supply to 3.125 BTC per block, so the marginal seller is ETF redemptions, not miners. " +
  "The Fed decides rates on 10 December; a cut would ease the liquidity squeeze behind the sell-off. " +
  "Call: $52,000 on Christmas Day 2026, range $42,000-$58,000, confidence 55%. " +
  "Wrong if ETF outflows exceed another $2bn before Christmas, or the Fed holds and BTC breaks below $40,000.\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
