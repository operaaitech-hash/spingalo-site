// Charts for the Lab results pages: inline SVG, drawn at build time from seo/data/lab.json.
// No script is needed to read them. Every chart is drawn twice, once for a wide column and once for a phone,
// and the stylesheet shows the one that fits, so text stays the same size on both. Colours and type come from
// the site's own tokens (see the "Lab results" block in seo.css). Each chart has a table view beside it.
const { pct, pct1, pct2, gbp, int } = require("./format.js");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const n1 = (x) => Number(x.toFixed(1));
const svg = (W, H, label, inner, cls) =>
  `<svg class="${cls}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
const text = (x, y, s, cls = "", anchor = "start") => `<text x="${n1(x)}" y="${n1(y)}"${cls ? ` class="${cls}"` : ""}${anchor !== "start" ? ` text-anchor="${anchor}"` : ""}>${esc(s)}</text>`;
const line = (x1, y1, x2, y2, cls) => `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" class="${cls}"/>`;
const both = (fn) => svg(...fn(true), "wide") + svg(...fn(false), "narrow");

// Round numbers for an axis.
function ticks(lo, hi, want = 5) {
  const span = hi - lo, raw = span / want, mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => span / s <= want + 0.5) || 10 * mag;
  const out = [];
  for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + 1e-9; v += step) out.push(Number(v.toFixed(6)));
  return out;
}

// Keep stacked labels from sitting on each other: push them apart to at least `gap`, inside [min, max].
function spread(ys, gap, min, max) {
  const idx = ys.map((y, i) => i).sort((a, b) => ys[a] - ys[b]);
  const out = ys.slice();
  for (let k = 1; k < idx.length; k++) if (out[idx[k]] - out[idx[k - 1]] < gap) out[idx[k]] = out[idx[k - 1]] + gap;
  const over = out[idx[idx.length - 1]] - max;
  if (over > 0) for (let k = idx.length - 1; k >= 0; k--) { out[idx[k]] -= over; if (k > 0 && out[idx[k]] - out[idx[k - 1]] >= gap) break; }
  for (let k = idx.length - 2; k >= 0; k--) if (out[idx[k + 1]] - out[idx[k]] < gap) out[idx[k]] = out[idx[k + 1]] - gap;
  return out.map((y) => Math.max(min, y));
}

/* ------------------------------------------------------------------------------------------------
   How the nights end, spin by spin. Two curves closing on each other: the gold one rises from the
   floor (nights that have reached the target), the red one comes down from the ceiling (nights that
   have lost the bankroll). The gap left between them is the nights still playing.
   course: [[spin, reached, lost, playing], ...]
------------------------------------------------------------------------------------------------ */
function course(course, { hasTarget = true, targetLabel = "Reached the target", lostLabel = "Lost the bankroll" } = {}) {
  const last = course[course.length - 1];
  const maxSpin = last[0];
  const label = `Share of nights that had ${hasTarget ? "reached the target, " : ""}lost the bankroll or were still playing after each spin, up to spin ${maxSpin}. At the end: ${hasTarget ? `${pct2(last[1])} reached the target, ` : ""}${pct2(last[2])} lost the bankroll, ${pct2(last[3])} still playing.`;
  const draw = (wide) => {
    const W = wide ? 720 : 360, H = wide ? 330 : 318;
    const m = wide ? { l: 44, r: 176, t: 14, b: 38 } : { l: 36, r: 10, t: 12, b: 96 };
    const pw = W - m.l - m.r, ph = H - m.t - m.b;
    const X = (s) => m.l + (s / maxSpin) * pw, Y = (p) => m.t + ph - (p / 100) * ph;
    let g = "";
    for (const p of [0, 25, 50, 75, 100]) g += line(m.l, Y(p), m.l + pw, Y(p), "lc-grid") + text(m.l - 8, Y(p) + 4, `${p}%`, "", "end");
    for (const s of ticks(0, maxSpin, wide ? 4 : 4)) g += text(X(s), m.t + ph + 20, s === 0 ? "0" : int(s), "", "middle");
    g += text(m.l + pw / 2, m.t + ph + (wide ? 36 : 36), "spins played", "", "middle");
    const up = course.map((r) => `${n1(X(r[0]))},${n1(Y(r[1]))}`), down = course.map((r) => `${n1(X(r[0]))},${n1(Y(100 - r[2]))}`);
    if (hasTarget) g += `<path d="M${n1(m.l)},${n1(Y(0))} L${up.join(" L")} L${n1(m.l + pw)},${n1(Y(0))} Z" class="lc-area-gold"/>`;
    g += `<path d="M${n1(m.l)},${n1(Y(100))} L${down.join(" L")} L${n1(m.l + pw)},${n1(Y(100))} Z" class="lc-area-red"/>`;
    if (hasTarget) g += `<path d="M${up.join(" L")}" class="lc-line-gold"/>`;
    g += `<path d="M${down.join(" L")}" class="lc-line-red"/>`;
    const rows = [];
    if (hasTarget) rows.push({ name: targetLabel, v: last[1], y: Y(last[1] / 2), cls: "lc-key-gold" });
    rows.push({ name: "Still playing", v: last[3], y: Y(last[1] + last[3] / 2), cls: "lc-key-ivory" });
    rows.push({ name: lostLabel, v: last[2], y: Y(100 - last[2] / 2), cls: "lc-key-red" });
    if (wide) {
      const ys = spread(rows.map((r) => r.y), 40, m.t + 12, m.t + ph - 18);
      rows.forEach((r, i) => {
        const x = m.l + pw + 14;
        g += `<rect x="${x}" y="${n1(ys[i] - 9)}" width="10" height="10" rx="2" class="${r.cls}"/>`;
        g += text(x + 18, ys[i], r.name, "lc-name") + text(x + 18, ys[i] + 17, pct2(r.v), "lc-val");
      });
    } else {
      rows.forEach((r, i) => {
        const y = m.t + ph + 56 + i * 17;
        g += `<rect x="${m.l}" y="${y - 9}" width="10" height="10" rx="2" class="${r.cls}"/>`;
        g += text(m.l + 18, y, r.name, "lc-name") + text(W - m.r, y, pct2(r.v), "lc-val", "end");
      });
    }
    return [W, H, label, g];
  };
  return both(draw);
}

/* ------------------------------------------------------------------------------------------------
   The biggest stake of the night. One thin column per stake size, placed on a true pound scale so the
   shape of the ladder shows. stakes: [[pounds, pct], ...]
------------------------------------------------------------------------------------------------ */
function stakes(stakes, { other = 0, unit = 10 } = {}) {
  const maxP = Math.max(...stakes.map((s) => s[0])), maxV = Math.max(...stakes.map((s) => s[1]));
  const top = stakes.slice().sort((a, b) => b[1] - a[1])[0];
  const label = `Share of nights by the biggest single stake placed. Most common: ${gbp(top[0])} in ${pct2(top[1])} of nights. Largest shown: ${gbp(maxP)}.`;
  const draw = (wide) => {
    const W = wide ? 720 : 360, H = wide ? 300 : 260;
    const m = wide ? { l: 44, r: 16, t: 26, b: 44 } : { l: 36, r: 10, t: 24, b: 44 };
    const pw = W - m.l - m.r, ph = H - m.t - m.b;
    const xMax = Math.ceil((maxP + unit) / 50) * 50;
    const yT = ticks(0, maxV * 1.08, 4), yMax = Math.max(yT[yT.length - 1], maxV);
    const X = (p) => m.l + (p / xMax) * pw, Y = (v) => m.t + ph - (v / yMax) * ph;
    const bw = Math.max(3, Math.min(24, (unit / xMax) * pw - 2));
    let g = "";
    for (const v of yT) g += line(m.l, Y(v), m.l + pw, Y(v), "lc-grid") + text(m.l - 8, Y(v) + 4, `${v}%`, "", "end");
    const xStep = xMax <= 150 ? 25 : xMax <= 400 ? 50 : 100;
    for (let p = 0; p <= xMax; p += xStep) if (wide || p % (xStep * 2) === 0) g += text(X(p), m.t + ph + 20, gbp(p), "", "middle");
    g += text(m.l + pw / 2, m.t + ph + 38, "biggest stake of the night", "", "middle");
    for (const [p, v] of stakes) {
      const x = X(p) - bw / 2, y = Y(v), h = m.t + ph - y, r = Math.min(4, bw / 2, h);
      g += `<path d="M${n1(x)},${n1(m.t + ph)} V${n1(y + r)} Q${n1(x)},${n1(y)} ${n1(x + r)},${n1(y)} H${n1(x + bw - r)} Q${n1(x + bw)},${n1(y)} ${n1(x + bw)},${n1(y + r)} V${n1(m.t + ph)} Z" class="lc-bar"><title>${esc(`${gbp(p)}: ${pct2(v)} of nights`)}</title></path>`;
    }
    // Name the columns that carry the shape: the few tallest, never every one.
    const named = stakes.filter((s) => s[1] >= Math.max(8, maxV * 0.45)).slice(0, wide ? 6 : 4);
    for (const [p, v] of named) g += text(X(p), Y(v) - 7, gbp(p), "lc-val", "middle");
    return [W, H, label, g];
  };
  return both(draw);
}

/* ------------------------------------------------------------------------------------------------
   One night, spin by spin. path: bankroll after each spin, starting with the bankroll itself.
------------------------------------------------------------------------------------------------ */
function night(path, { bankroll, target }) {
  const spins = path.length - 1, end = path[spins];
  const label = `One simulated night: the bankroll after each of ${spins} spins, from ${gbp(bankroll)} to ${gbp(end)}.`;
  const draw = (wide) => {
    const W = wide ? 720 : 360, H = wide ? 280 : 240;
    const m = wide ? { l: 52, r: 96, t: 16, b: 40 } : { l: 44, r: 12, t: 14, b: 40 };
    const pw = W - m.l - m.r, ph = H - m.t - m.b;
    const lo = Math.min(...path, bankroll), hi = Math.max(...path, bankroll + (target || 0));
    const pad = Math.max(20, (hi - lo) * 0.08);
    const yT = ticks(Math.max(0, lo - pad), hi + pad, 4);
    const y0 = Math.min(yT[0], Math.max(0, lo - pad)), y1 = Math.max(yT[yT.length - 1], hi + pad);
    const X = (s) => m.l + (s / spins) * pw, Y = (v) => m.t + ph - ((v - y0) / (y1 - y0)) * ph;
    let g = "";
    for (const v of yT) g += line(m.l, Y(v), m.l + pw, Y(v), "lc-grid") + text(m.l - 8, Y(v) + 4, gbp(v), "", "end");
    for (const s of ticks(0, spins, wide ? 6 : 4).filter((s) => Number.isInteger(s))) g += text(X(s), m.t + ph + 20, String(s), "", "middle");
    g += text(m.l + pw / 2, m.t + ph + 36, "spin", "", "middle");
    const refs = [{ v: bankroll, name: `Start ${gbp(bankroll)}` }];
    if (target) refs.push({ v: bankroll + target, name: `Target ${gbp(bankroll + target)}` });
    for (const r of refs) {
      g += line(m.l, Y(r.v), m.l + pw, Y(r.v), "lc-ref");
      g += wide ? text(m.l + pw + 10, Y(r.v) + 4, r.name, "lc-name") : text(m.l + pw, Y(r.v) - 6, r.name, "lc-name", "end");
    }
    g += `<path d="M${path.map((v, i) => `${n1(X(i))},${n1(Y(v))}`).join(" L")}" class="lc-line-gold"/>`;
    g += `<circle cx="${n1(X(spins))}" cy="${n1(Y(end))}" r="4.5" class="lc-dot-gold"><title>${esc(`${gbp(end)} after ${spins} spins`)}</title></circle>`;
    return [W, H, label, g];
  };
  return both(draw);
}

/* ------------------------------------------------------------------------------------------------
   The ceiling. One lane per bankroll, a 0 to 100% scale, a dashed mark at the ceiling, and a dot for
   each system. lanes: [{ label, ceiling, dots: [{ name, v, kind }] }]   kind: "lead" | "plain" | "base"
------------------------------------------------------------------------------------------------ */
function lanes(lanes, { measure = "reached the target" } = {}) {
  const label = `For each bankroll, the share of nights that ${measure}, shown against the ceiling. ` + lanes.map((l) => `${l.label}: ceiling ${pct1(l.ceiling)}; ${l.dots.filter((d) => d.kind !== "plain").map((d) => `${d.name} ${pct1(d.v)}`).join(", ")}`).join(". ") + ".";
  const draw = (wide) => {
    const W = wide ? 720 : 360, laneH = wide ? 78 : 110;
    const m = wide ? { l: 78, r: 22, t: 8, b: 34 } : { l: 6, r: 16, t: 6, b: 32 };
    const H = m.t + laneH * lanes.length + m.b, pw = W - m.l - m.r;
    const X = (p) => m.l + (p / 100) * pw;
    let g = "";
    const axisY = m.t + laneH * lanes.length;
    for (const p of [0, 25, 50, 75, 100]) g += text(X(p), axisY + 20, `${p}%`, "", p === 0 && !wide ? "start" : p === 100 ? "end" : "middle");
    lanes.forEach((ln, i) => {
      const top = m.t + i * laneH, cy = top + (wide ? 40 : 60);
      g += wide ? text(m.l - 16, cy + 4, ln.label, "lc-val", "end") : text(m.l, top + 16, `${ln.label} bankroll`, "lc-val");
      g += line(X(0), cy, X(100), cy, "lc-grid");
      for (const p of [0, 25, 50, 75, 100]) g += line(X(p), cy - 3, X(p), cy + 3, "lc-grid");
      // ceiling
      g += line(X(ln.ceiling), cy - 18, X(ln.ceiling), cy + 10, "lc-ref");
      const cRight = ln.ceiling > 86;
      g += text(X(ln.ceiling) + (cRight ? 0 : 0), cy - 24, `ceiling ${pct1(ln.ceiling)}`, "lc-name", cRight ? "end" : "middle");
      // dots: plain first, then the named ones on top
      const order = { plain: 0, base: 1, lead: 2 };
      for (const d of ln.dots.slice().sort((a, b) => order[a.kind] - order[b.kind])) g += `<circle cx="${n1(X(d.v))}" cy="${cy}" r="${d.kind === "plain" ? 4 : 5}" class="lc-dot-${d.kind === "lead" ? "gold" : d.kind === "base" ? "ivory" : "plain"}"><title>${esc(`${d.name}: ${pct2(d.v)}`)}</title></circle>`;
      // names under the lane: the base on its dot, the leaders right-aligned to their dot
      const base = ln.dots.find((d) => d.kind === "base"), leads = ln.dots.filter((d) => d.kind === "lead");
      if (base) g += text(X(base.v), cy + 24, `${base.name} ${pct1(base.v)}`, "lc-name", base.v < 12 ? "start" : "middle");
      if (leads.length) {
        const lx = Math.max(...leads.map((d) => d.v));
        const names = leads.length > 2 ? `${leads.length} systems level` : leads.map((d) => d.name).join(", ");
        // One row of names when both fit; a second row only when they would touch (about 6.1px a character).
        const leadText = leads.length > 2 ? names : leads.length === 2 ? `${names}, level` : `${names} ${pct1(lx)}`, cw = 6.1;
        const baseEnd = base ? (base.v < 12 ? X(base.v) + `${base.name} ${pct1(base.v)}`.length * cw : X(base.v) + (`${base.name} ${pct1(base.v)}`.length * cw) / 2) : -Infinity;
        const clear = X(lx) + 6 - leadText.length * cw > baseEnd + 10;
        g += text(X(lx) + 6, cy + (clear ? 24 : 40), leadText, "lc-name", "end");
      }
    });
    return [W, H, label, g];
  };
  return both(draw);
}

/* ------------------------------------------------------------------------------------------------
   The price paid: a dot and its 95% margin for each row, against one dashed line at the house edge.
   rows: [{ name, v, moe }]
------------------------------------------------------------------------------------------------ */
function price(rows, { edge, unitLabel = "lost per £100 staked" }) {
  const inside = rows.filter((r) => Math.abs(r.v - edge) <= r.moe).length;
  const label = `Pounds ${unitLabel} in the simulation, with a 95% margin, for ${rows.length} systems, against the house edge of ${gbp(edge, 4)}. ${inside} of ${rows.length} margins contain the house edge. ` + rows.map((r) => `${r.name} ${gbp(r.v, 3)} plus or minus ${r.moe.toFixed(3)}`).join("; ") + ".";
  const draw = (wide) => {
    const W = wide ? 720 : 360, rowH = wide ? 30 : 44;
    const m = wide ? { l: 150, r: 132, t: 30, b: 34 } : { l: 10, r: 14, t: 30, b: 34 };
    const H = m.t + rowH * rows.length + m.b, pw = W - m.l - m.r;
    const lo = Math.min(edge, ...rows.map((r) => r.v - r.moe)), hi = Math.max(edge, ...rows.map((r) => r.v + r.moe));
    const pad = (hi - lo) * 0.08, x0 = lo - pad, x1 = hi + pad;
    const X = (v) => m.l + ((v - x0) / (x1 - x0)) * pw;
    const bottom = m.t + rowH * rows.length;
    let g = "";
    for (const v of ticks(x0, x1, wide ? 5 : 3)) g += line(X(v), m.t, X(v), bottom, "lc-grid") + text(X(v), bottom + 20, `£${v.toFixed(2)}`, "", "middle");
    g += line(X(edge), m.t - 8, X(edge), bottom, "lc-ref") + text(X(edge), m.t - 14, `house edge ${gbp(edge, 4)}`, "lc-name", "middle");
    rows.forEach((r, i) => {
      const top = m.t + i * rowH, cy = wide ? top + rowH / 2 : top + 30;
      if (wide) { g += text(m.l - 16, cy + 4, r.name, "lc-name", "end") + text(W - 6, cy + 4, `${gbp(r.v, 3)} ±${r.moe.toFixed(3)}`, "lc-val", "end"); }
      else { g += text(m.l, top + 16, r.name, "lc-name") + text(W - m.r, top + 16, `${gbp(r.v, 3)} ±${r.moe.toFixed(3)}`, "lc-val", "end"); }
      g += line(X(r.v - r.moe), cy, X(r.v + r.moe), cy, "lc-whisker");
      g += `<circle cx="${n1(X(r.v))}" cy="${n1(cy)}" r="4.5" class="lc-dot-gold"><title>${esc(`${r.name}: ${gbp(r.v, 4)} per £100 staked, 95% margin ${gbp(r.v - r.moe, 4)} to ${gbp(r.v + r.moe, 4)}`)}</title></circle>`;
    });
    return [W, H, label, g];
  };
  return both(draw);
}

/* ------------------------------------------------------------------------------------------------
   How far the simulated shares sit from the exact ones, counted in standard errors.
   z: sorted list of differences. Columns half a standard error wide, with the 95% lines marked.
------------------------------------------------------------------------------------------------ */
function spreadOfZ(m, { limit = 1.96, noun = "comparisons" } = {}) {
  const lo = m.columnsFrom, step = m.columnStep, hi = lo + step * m.columns.length, outside = m.outside;
  const bins = m.columns.map((n, i) => ({ from: lo + i * step, to: lo + (i + 1) * step, n }));
  if (bins.reduce((a, b) => a + b.n, 0) !== m.compared) throw new Error("lab: the columns of the margin chart do not add up");
  const label = `${m.compared} ${noun}: how far each simulated figure sits from the exact one, in standard errors. ${outside} fall outside the 95% margin of ${limit} standard errors either side. ` + bins.map((b) => `${b.from} to ${b.to}: ${b.n}`).join("; ") + ".";
  const draw = (wide) => {
    const W = wide ? 720 : 360, H = wide ? 280 : 250;
    const m = wide ? { l: 44, r: 16, t: 30, b: 46 } : { l: 34, r: 10, t: 30, b: 46 };
    const pw = W - m.l - m.r, ph = H - m.t - m.b;
    const maxN = Math.max(...bins.map((b) => b.n)), yT = ticks(0, maxN * 1.05, 4), yMax = Math.max(yT[yT.length - 1], maxN);
    const X = (v) => m.l + ((v - lo) / (hi - lo)) * pw, Y = (n) => m.t + ph - (n / yMax) * ph;
    let g = "";
    for (const v of yT) g += line(m.l, Y(v), m.l + pw, Y(v), "lc-grid") + text(m.l - 8, Y(v) + 4, String(v), "", "end");
    for (let v = -3; v <= 3; v += wide ? 1 : 1) g += text(X(v), m.t + ph + 20, v === 0 ? "0" : (v > 0 ? "+" : "\u2212") + Math.abs(v), "", "middle");
    g += text(m.l + pw / 2, m.t + ph + 38, wide ? "simulated minus exact, in standard errors" : "simulated minus exact, standard errors", "", "middle");
    const bw = Math.min(24, (step / (hi - lo)) * pw - 2);
    for (const b of bins) {
      if (!b.n) continue;
      const x = X((b.from + b.to) / 2) - bw / 2, y = Y(b.n), r = Math.min(4, m.t + ph - y);
      g += `<path d="M${n1(x)},${n1(m.t + ph)} V${n1(y + r)} Q${n1(x)},${n1(y)} ${n1(x + r)},${n1(y)} H${n1(x + bw - r)} Q${n1(x + bw)},${n1(y)} ${n1(x + bw)},${n1(y + r)} V${n1(m.t + ph)} Z" class="lc-bar"><title>${esc(`${b.from} to ${b.to} standard errors: ${b.n}`)}</title></path>`;
    }
    for (const s of [-1, 1]) g += line(X(s * limit), m.t - 6, X(s * limit), m.t + ph, "lc-ref");
    g += text(X(-limit) - 6, m.t - 12, wide ? "95% margin" : "95%", "lc-name", "end") + text(X(limit) + 6, m.t - 12, wide ? "95% margin" : "95%", "lc-name");
    return [W, H, label, g];
  };
  return both(draw);
}

module.exports = { course, stakes, night, lanes, price, spreadOfZ };
