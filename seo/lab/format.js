// Number and wording helpers for the Lab results pages. Every figure a page prints passes through here,
// so the rules the pages follow (exact figure first, no ranking inside the margin) live in one place.
const nf0 = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 });
const int = (x) => nf0.format(Math.round(x));
const fixed = (x, d) => Number(x).toFixed(d);
const pct = (x, d = 2) => `${fixed(x, d)}%`;
const pct1 = (x) => pct(x, 1);
const pct2 = (x) => pct(x, 2);
// Pounds. Whole pounds print without pence.
const gbp = (x, d) => {
  const a = Math.abs(x);
  const dd = d === undefined ? (Math.abs(a - Math.round(a)) < 0.005 ? 0 : 2) : d;
  return `£${new Intl.NumberFormat("en-GB", { minimumFractionDigits: dd, maximumFractionDigits: dd }).format(a)}`;
};
// A result in words: "£17.33 down", "£100 up", "level".
// An average such as -32.0043 prints as "£32.00 down"; only a true whole number of pounds drops the pence.
const result = (x, d) => (Math.abs(x) < 0.005 ? "level" : `${gbp(x, d === undefined ? (Math.abs(x - Math.round(x)) < 0.00005 ? 0 : 2) : d)} ${x < 0 ? "down" : "up"}`);
// The same result as a signed figure for table cells: "\u2212£17.33", "+£100".
const signed = (x, d) => (Math.abs(x) < 0.005 ? "£0" : `${x < 0 ? "\u2212" : "+"}${gbp(x, d === undefined ? (Math.abs(x - Math.round(x)) < 0.00005 ? 0 : 2) : d)}`);
const millions = (n) => `${Math.floor(n / 1e6)} million`;
const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
const word = (n) => (n >= 0 && n < words.length ? words[n] : String(n));
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const list = (a) => (a.length <= 1 ? a.join("") : a.length === 2 ? `${a[0]} and ${a[1]}` : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);

// The figure a page leads with for a setting: the exact one where it exists, the simulated one otherwise.
function lead(f) {
  if (f.exact) return { exact: true, target: f.exact.target, bust: f.exact.bust, still: f.exact.stillPlaying, mean: f.exact.mean, avgSpins: f.exact.avgSpins, avgStaked: f.exact.avgStaked };
  return { exact: false, target: f.target, bust: f.bust, still: f.stillPlaying, mean: f.mean, avgSpins: f.avgSpins, avgStaked: f.avgStaked };
}

// Ranking rule (applied by the build, never by hand): who is ahead on one measure?
// - If every row has an exact figure, the exact figures settle it (equal to four decimals counts as level).
// - Otherwise a row is ahead of another only when the gap is larger than the two 95% margins added together.
// Returns the rows that are level at the top, and whether the answer is settled by exact figures.
function leaders(rows, { key = "target", moeKey = "targetMoe", highest = true } = {}) {
  const sign = highest ? 1 : -1;
  const allExact = rows.every((r) => r.f.exact);
  if (allExact) {
    const top = Math.max(...rows.map((r) => sign * r.f.exact[key]));
    return { settled: "exact", rows: rows.filter((r) => Math.abs(sign * r.f.exact[key] - top) < 0.00005) };
  }
  const val = (r) => sign * r.f[key];
  const best = rows.reduce((a, b) => (val(b) > val(a) ? b : a));
  const level = rows.filter((r) => r === best || val(best) - val(r) <= best.f[moeKey] + r.f[moeKey]);
  return { settled: level.length === 1 ? "margin" : "level", rows: level.sort((a, b) => val(b) - val(a)) };
}

module.exports = { int, fixed, pct, pct1, pct2, gbp, result, signed, millions, word, cap, list, lead, leaders };
