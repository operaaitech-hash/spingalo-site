// The hand-written part of each system page: seo/lab/notes/<system>.md.
// A note is prose with tokens such as {{d.cutByMoney|pct1}} and guard lines such as
//   assert d.cutByMoney > 25
// Every figure in the prose is a token read from seo/data/lab.json, and every claim the prose leans on is a
// guard. The build stops on a missing token or a false guard, so the words cannot drift away from the record.
const fs = require("fs");
const path = require("path");
const F = require("./format.js");

// Short names for the 25 settings, so notes read naturally. d = the Lab default, nt = no target.
const ALIAS = {
  d: {}, nt: { target: 0 },
  american: { wheel: "american" }, french: { wheel: "french" },
  dozen: { bet: "dozen" }, corner: { bet: "corner" }, split: { bet: "split" }, straight: { bet: "straight" },
  am_dozen: { wheel: "american", bet: "dozen" }, am_corner: { wheel: "american", bet: "corner" }, am_split: { wheel: "american", bet: "split" }, am_straight: { wheel: "american", bet: "straight" },
  t50: { target: 50 }, t250: { target: 250 }, t500: { target: 500 },
  b200: { bankroll: 200 }, b1000: { bankroll: 1000 }, b2000: { bankroll: 2000 },
  n50: { spins: 50, target: 0 }, n100: { spins: 100, target: 0 }, n500: { spins: 500, target: 0 }, n1000: { spins: 1000, target: 0 },
  m50: { tableMax: 50 }, m100: { tableMax: 100 }, m200: { tableMax: 200 },
};
const keyOf = (s) => `${s.wheel}|${s.bet}|b${s.bankroll}|u${s.unit}|m${s.tableMax}|n${s.spins}|t${s.target}`;

// A setting's figures with the few derived values the pages use. Nothing here is typed: it is all arithmetic
// on the export.
function wrap(f, setting) {
  const L = F.lead(f);
  return {
    ...f, L, setting,
    perSpin: (f.exact || f).lostPerSpin,        // pounds lost per spin played, on average
    stakePerSpin: (f.exact || f).stakePerSpin,  // average stake on a spin
    ceiling: setting.target > 0 ? (setting.bankroll / (setting.bankroll + setting.target)) * 100 : null,
    moe: Math.max(f.targetMoe, f.bustMoe),
  };
}

function systemContext(L, id) {
  const sys = L.systems[id];
  const one = (sid) => {
    const out = {};
    for (const [alias, patch] of Object.entries(ALIAS)) {
      const setting = { ...L.base, ...patch }, key = keyOf(setting);
      const f = L.systems[sid].settings[key];
      if (f) out[alias] = wrap(f, setting);
    }
    return out;
  };
  const mine = one(id);
  const chart = sys.charts[keyOf(L.base)];
  const others = {};
  for (const sid of Object.keys(L.systems)) others[sid.replace(/[^a-z0-9]/g, "_")] = { name: L.systems[sid].name, ...one(sid), s: one(sid) };
  return {
    id, name: sys.name, ...mine, s: mine, o: others,
    stake: Object.fromEntries(chart.biggestStake.map(([p, v]) => [String(p), v])),
    run: Object.fromEntries(chart.longestLosingRun.map(([n, v]) => [String(n), v])),
    exactCount: sys.exactChecked, simOnlyCount: Object.keys(sys.settings).length - sys.exactChecked, settingsCount: Object.keys(sys.settings).length,
    pooled: L.price.bySystemSingleZero[id], wheelPrice: L.price.byWheel, edge: L.price.byWheel.european.edgePer100,
    sessions: mine.d.sessions,
  };
}

// The standard phrases. A sentence that gives a reached-the-target share always gives the lost-the-bankroll
// share and the average result with it, so the phrase is made here and nowhere else.
// An exact share that would print as 0.0% is given in words.
const losesWhole = (x) => { const B = F.gbp(x.setting.bankroll); return x.L.bust < 0.05 ? `practically never loses the whole ${B}` : `loses the whole ${B} ${F.pct1(x.L.bust)} of the time`; };
const MACROS = {
  outcome(x) {
    const T = x.setting.target, B = x.setting.bankroll;
    if (!T) return MACROS.lostOutcome(x);
    if (x.L.exact) return `reaches the +${F.gbp(T)} target ${F.pct1(x.L.target)} of the time and ${losesWhole(x)}, for an average night of ${F.result(x.L.mean)}`;
    return `reached the +${F.gbp(T)} target in ${F.pct2(x.target)} of ${F.int(x.sessions)} simulated nights and lost the whole ${F.gbp(B)} in ${F.pct2(x.bust)}, for an average night of ${F.result(x.mean)} (simulation only, margin ±${x.moe.toFixed(2)} points)`;
  },
  lostOutcome(x) {
    const B = x.setting.bankroll;
    if (x.L.exact) return `${losesWhole(x)}, for an average night of ${F.result(x.L.mean)}`;
    return `lost the whole ${F.gbp(B)} in ${F.pct2(x.bust)} of ${F.int(x.sessions)} simulated nights, for an average night of ${F.result(x.mean)} (simulation only, margin ±${x.bustMoe.toFixed(2)} points)`;
  },
  simCheck(x) {
    if (!x.L.exact) throw new Error("simCheck is for settings with an exact figure");
    if (!x.setting.target) return `A simulation of ${F.int(x.sessions)} nights gave ${F.pct2(x.bust)}, within ±${x.bustMoe.toFixed(2)} points, and an average night of ${F.result(x.mean)}.`;
    return `A simulation of ${F.int(x.sessions)} nights gave ${F.pct2(x.target)} and ${F.pct2(x.bust)}, each within ±${x.moe.toFixed(2)} points, and an average night of ${F.result(x.mean)}.`;
  },
};
const FORMATS = {
  pct0: (v) => F.pct(v, 0), pct1: F.pct1, pct2: F.pct2,
  gbp: (v) => F.gbp(v), gbp0: (v) => F.gbp(v, 0), gbp2: (v) => F.gbp(v, 2), gbp3: (v) => F.gbp(v, 3), gbp4: (v) => F.gbp(v, 4),
  result: (v) => F.result(v), result0: (v) => F.result(v, 0),
  int: (v) => F.int(v), fixed1: (v) => F.fixed(v, 1), fixed2: (v) => F.fixed(v, 2), word: (v) => F.word(v), Word: (v) => F.cap(F.word(v)),
  pence: (v) => (v >= 1 ? F.gbp(v, 2) : `${Math.round(v * 100)}p`),
  raw: (v) => String(v),
};

function resolve(ctx, expr, where) {
  let v = ctx;
  for (const part of expr.split(".")) {
    if (v === null || v === undefined || !(part in Object(v))) throw new Error(`${where}: token {{${expr}}} has no value at "${part}"`);
    v = v[part];
  }
  return v;
}
function fill(text, ctx, where) {
  return text.replace(/\{\{\s*([^}|]+?)\s*(?:\|\s*([A-Za-z0-9]+))?\s*\}\}/g, (m, expr, fmt) => {
    const v = resolve(ctx, expr, where);
    if (fmt && MACROS[fmt]) return MACROS[fmt](v);
    if (v === null || v === undefined || (typeof v === "number" && !Number.isFinite(v))) throw new Error(`${where}: token ${m} is empty`);
    if (typeof v === "object") throw new Error(`${where}: token ${m} is not a single value`);
    if (!fmt) return String(v);
    if (!FORMATS[fmt]) throw new Error(`${where}: unknown format in ${m}`);
    return FORMATS[fmt](v);
  });
}
function guard(expr, ctx, where) {
  let ok;
  try { ok = new Function("c", `with (c) { return (${expr}); }`)(ctx); }
  catch (e) { throw new Error(`${where}: guard "${expr}" could not be read (${e.message})`); }
  if (ok !== true) throw new Error(`${where}: guard is false: ${expr}`);
}

// File format: frontmatter (same small YAML subset as the guides), then sections opened by "## rule" and
// "## notes". Lines starting with "assert " anywhere in the body are guards and are never printed.
function loadNote(dir, id, L, parseFrontmatter) {
  const file = path.join(dir, `${id}.md`);
  if (!fs.existsSync(file)) return null;
  const src = fs.readFileSync(file, "utf8");
  if (/[\u2013\u2014]/.test(src)) throw new Error(`${file}: dash character`);
  const { data, body } = parseFrontmatter(src);
  const ctx = systemContext(L, id);
  const where = `lab/notes/${id}.md`;
  const guards = [], sections = {};
  let cur = null;
  for (const line of body.split("\n")) {
    const g = line.match(/^assert\s+(.+)$/);
    if (g) { guards.push(g[1].trim()); continue; }
    const h = line.match(/^##\s+(rule|notes)\s*$/);
    if (h) { cur = h[1]; sections[cur] = []; continue; }
    if (cur) sections[cur].push(line);
  }
  for (const g of guards) guard(g, ctx, where);
  for (const k of ["title", "heading", "description", "social", "answer", "slug"]) if (!data[k]) throw new Error(`${where}: missing ${k}`);
  for (const k of ["rule", "notes"]) if (!sections[k]) throw new Error(`${where}: missing section "## ${k}"`);
  const f = (t) => fill(t, ctx, where);
  const note = {
    id, ctx, guards: guards.length,
    slug: data.slug, title: f(data.title), h1: f(data.heading), description: f(data.description), social: f(data.social), answer: f(data.answer), more: data.more ? f(data.more) : null,
    guide: data.guide || null, guideText: data.guideText || null,
    rule: f(sections.rule.join("\n").trim()), notes: f(sections.notes.join("\n").trim()),
    faq: (data.faq || []).map((q) => ({ q: f(q.q), a: f(q.a) })),
  };
  note.words = note.notes.replace(/[*#\[\]()]/g, " ").split(/\s+/).filter(Boolean).length;
  if (note.words < 400) throw new Error(`${where}: the notes are ${note.words} words; at least 400 are needed`);
  if (note.faq.length < 3) throw new Error(`${where}: at least three questions written for this system are needed`);
  if (guards.length < 4) throw new Error(`${where}: at least four guards are needed`);
  return note;
}

module.exports = { loadNote, systemContext, wrap, keyOf, ALIAS, MACROS, fill };
