/** "5K+" → 5000, "100+" → 100. Google Play install brackets are lower bounds. */
export function bracketToNumber(bracket: string): number {
  const m = bracket.trim().match(/^([\d.,]+)\s*([KMB])?\+?$/i);
  if (!m) return 0;
  const n = parseFloat(m[1].replace(/,/g, ""));
  const mult = { K: 1e3, M: 1e6, B: 1e9 }[(m[2] ?? "").toUpperCase() as "K" | "M" | "B"] ?? 1;
  return n * mult;
}
