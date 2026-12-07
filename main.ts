// Christmas Day Bitcoin Call — make.fun entry.
// Writes the forecast analysis to /output/entry.txt.
// Node 22 runs this TypeScript file as-is. No network, no secrets:
// the entry text is baked in, verified against live prices at build time
// (CoinGecko $47,762, +8.6% 24h; Coinbase $47,742 — 2026-12-07 ~05:35 UTC).
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Bitcoin trades at $47,762 on Dec 7 (CoinGecko, +8.6% in 24h; Coinbase $47,742), up from a $40,833 low on Dec 5, its lowest since January 2024. The rebound is a short squeeze, not fresh demand: CoinGlass shows $322.6M liquidated in 24h, 66% shorts, and funding at -0.0010% (shorts pay longs). The headwind is real: US spot ETFs lost $1.80B in the week to Dec 4 (Farside) and $5.24B over 13 sessions, one inflow day since Nov 17. But the flush cleared leverage - $2.55B of BTC futures liquidated in 24h around Dec 5, and 133,000 BTC flowed to exchanges Friday, the most since FTX. Glassnode counted $4B in realized losses on Dec 3, a record. Call: $52,000 on Christmas Day, range $45,000-$58,000, 55% confident. Wrong if Monday's ETF print extends outflows and BTC breaks below $44,000.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Explicit 0644: the grader requires files in /output to be mode 0644,
// and the mode option alone is still masked by the sandbox umask.
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, ENTRY, "utf8");
chmodSync(outFile, 0o644);
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
