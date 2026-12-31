/* The sums behind the bonus calculator. Served as /casino-offers/calc.js and used by the build's own checks. */
(function (root) {
  // spins:  value = what the spins win on average, less the average cost of playing the winnings through
  // match:  value = the bonus, less the average cost of playing it through
  function work(o) {
    var ret = o.gameReturn / 100, slot = o.spinReturn / 100;
    var face = o.kind === "spins" ? o.spins * o.each : o.bonus;
    var start = o.kind === "spins" ? face * slot : face;
    if (o.kind === "spins" && o.cap) start = Math.min(start, o.cap);
    var clear = o.wager ? (start * o.wager) / (o.counts / 100) : 0;
    var value = Math.max(0, start - clear * (1 - ret));
    return { face: face, start: start, clear: clear, value: value, rounds: o.stake ? Math.ceil(clear / o.stake - 1e-9) : 0, extra: face + clear };
  }
  if (typeof module !== "undefined") module.exports = work; else root.bonusWork = work;
})(typeof window !== "undefined" ? window : this);
