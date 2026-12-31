// The Lab results section (/lab/): the hub, one page per released system, the method page and the CSV download.
// Called by seo/build.js. Every figure on these pages is read from ONE file, seo/data/lab.json, which is written
// by seo-playbook-vaultaire/data-trackers/spingala/export.mjs. Nothing here types a result by hand.
//
// Files:  seo/data/lab.json        the export (simulated record, exact figures, checks)
//         seo/lab/release.json     which system pages are out, which are built but held, and the go-live date
//         seo/lab/notes/<id>.md    the hand-written part of each system page (tokens + guards)
//         seo/lab/format.js        number wording and the ranking rule
//         seo/lab/charts.js        inline SVG charts
//         seo/lab/notes.js         the notes reader
//         seo/lab/lint.js          the page rules, checked on every build
const fs = require("fs");
const path = require("path");
const F = require("./lab/format.js");
const C = require("./lab/charts.js");
const N = require("./lab/notes.js");
const lint = require("./lab/lint.js");

// Facts about the app, from seo/FACTS.md ("Lab results" and "Tools") and the Lab screen in the app.
const APP = {
  hit: "Hit the target", bust: "Went bust", still: "Still standing",
  free: ["flat", "martingale"], pro: "Spingala Pro (£4.99 a month, with a 7-day free trial)",
  maxNights: 10000, defaultNights: 5000,
};
const ORDER = ["martingale", "flat", "labouchere", "fibonacci", "dalembert", "paroli", "oscars-grind", "1326", "grand-martingale"];
const BET_WORDS = { even: "red", dozen: "a dozen", corner: "a corner", split: "a split", straight: "a single number" };
const BET_LABEL = { even: "Red", dozen: "Dozen", corner: "Corner", split: "Split", straight: "Single number" };
const WHEEL_LABEL = { european: "European", american: "American", french: "French, la partage" };
// Title as its authors published it.
const PAPER = { title: "S. N. Ethier and L. C. Stefanello, Long-term behavior of casino games (arXiv 2512.20818)", url: "https://arxiv.org/abs/2512.20818" };
const sentenceName = (id, name) => (id === "flat" ? "flat betting" : name);

function buildLab(ctx) {
  const { ROOT, SITE, CFG, esc, markdown, parseFrontmatter, shell, nextStep, prettyDate, ctaBlock, all } = ctx;
  let inline = ctx.inline;
  // LAB_JSON points the build at another export. It is for tests only, together with LAB_DRY (see build.js).
  const L = JSON.parse(fs.readFileSync(process.env.LAB_JSON || path.join(__dirname, "data", "lab.json"), "utf8"));
  if (L.schema !== 3) throw new Error(`lab: export schema ${L.schema}, this build reads schema 3`);
  const REL = JSON.parse(fs.readFileSync(path.join(__dirname, "lab", "release.json"), "utf8"));
  const warnings = [];

  // ---- dates. "Updated" on a page is the date of the newest run in the export, and nothing else moves it.
  // datePublished is the day the pages first went live (release.json). Until that is set it is the date of the
  // record's first run, never the build day, so a rebuild with no new nights changes no date.
  const firstLive = REL.firstLive || L.firstRun;
  if (!REL.firstLive) warnings.push("seo/lab/release.json has no firstLive date: JSON-LD datePublished uses the record's first run date until it is set on the day the Lab pages go live");
  const modified = L.lastRun > firstLive ? L.lastRun : firstLive;
  const lastmod = REL.firstLive ? modified : L.lastRun;
  const recordDate = L.batches.length === 1 ? `Simulated record of ${prettyDate(L.lastRun)}` : `Simulated record, updated ${prettyDate(L.lastRun)}`;

  // ---- the record
  const base = L.base, baseKey = N.keyOf(base);
  const ids = ORDER.filter((id) => L.systems[id]);
  for (const id of Object.keys(L.systems)) if (!ids.includes(id)) ids.push(id);
  const S = Object.fromEntries(ids.map((id) => [id, N.systemContext(L, id)]));
  const nameOf = (id) => L.systems[id].name;
  const perSetting = S[ids[0]].d.sessions;
  const edge = L.price.byWheel.european.edgePer100;
  const STD = `${F.gbp(base.bankroll)}, ${F.gbp(base.unit)} on red, a single-zero wheel, standing up at ${F.gbp(base.target)} ahead or after ${base.spins} spins`;
  const STD_LONG = `European single-zero wheel, ${F.gbp(base.unit)} on red, ${F.gbp(base.bankroll)} bankroll, ${F.gbp(base.tableMax)} table maximum, up to ${base.spins} spins, stand up at +${F.gbp(base.target)}`;
  const ranLine = L.batches.length === 1 ? `run ${prettyDate(L.firstRun)}` : `${L.batches.length} runs, ${prettyDate(L.firstRun)} to ${prettyDate(L.lastRun)}`;

  // ---- which system pages exist. A page needs: every setting at the threshold, a notes file whose guards pass,
  // and a place in release.json. Held pages are rendered and checked on every build but not written to the site.
  const notes = {};
  for (const id of ids) {
    const n = N.loadNote(path.join(__dirname, "lab", "notes"), id, L, parseFrontmatter);
    if (n) notes[id] = n;
  }
  const eligible = (id) => L.systems[id].eligible && !!notes[id];
  for (const id of [...REL.released, ...REL.held]) if (!eligible(id)) throw new Error(`lab: ${id} is listed in release.json but is not eligible (needs every setting at ${F.int(L.threshold)} nights and a notes file)`);
  const released = REL.released.slice(), held = REL.held.slice();
  const urlOf = (id) => `/lab/${notes[id].slug}/`;
  const CSV_URL = `/lab/data/lab-results-v${L.gridVersion}.csv`;
  const shareCard = `${SITE}${REL.shareCard}`;
  if (!fs.existsSync(path.join(ROOT, REL.shareCard))) throw new Error(`lab: share card ${REL.shareCard} is missing`);
  const guideUrl = (slug) => { const g = all.find((p) => p.slug === slug); if (!g) throw new Error(`lab: guide ${slug} not found`); return g.url; };
  const linkSys = (id, text) => (released.includes(id) ? `<a href="${urlOf(id)}">${esc(text || nameOf(id))}</a>` : esc(text || nameOf(id)));

  // ---- small HTML pieces, in the site's own classes
  const md = (s) => markdown(s).html.replace(/<p class="answer">/g, "<p>");
  const inlineBase = inline;
  inline = (s) => inlineBase(s).replace(/`([^`]+)`/g, "<code>$1</code>");
  const p = (s) => `<p>${inline(s)}</p>`;
  const source = (s) => `<p class="lab-source">${inline(s)}</p>`;
  const table = (head, rows, cls = "") => `<div class="table-wrap${cls ? " " + cls : ""}"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const asTable = (label, html) => `<details class="lab-table"><summary>${esc(label)}</summary>${html.replace(/<div class="(table-wrap[^"]*)">/, `<div class="$1" tabindex="0" role="region" aria-label="${esc(label)}">`)}</details>`;
  const figure = ({ caption, chart, src, tableLabel = "Show as a table", tableHtml }) =>
    `<figure class="lab-chart"><figcaption>${inline(caption)}</figcaption>${chart}${src ? source(src) : ""}${tableHtml ? asTable(tableLabel, tableHtml) : ""}</figure>`;
  const faqBlock = (faq) => `<div class="faq-list">${faq.map((f, i) => `<details${i === 0 ? " open" : ""}${f.id ? ` id="${f.id}"` : ""}><summary><span>${String(i + 1).padStart(2, "0")}</span>${esc(f.q)}<i>+</i></summary><p>${inline(f.a)}</p></details>`).join("\n")}</div>`;
  const plain = (t) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*(.+?)\*\*/g, "$1");
  const sourcesBlock = (list) => `<h2 id="sources">Sources</h2>\n<ul class="sources">${list.map((s) => `<li><a href="${s.url}"${/^https?:/.test(s.url) ? ' rel="noopener"' : ""}>${esc(s.title)}</a></li>`).join("")}</ul>`;
  const authorBox = `<div class="side-box author-box">
          <img src="${CFG.author.image}" alt="${esc(CFG.author.name)}" />
          <p class="label">Written by</p>
          <b>${CFG.author.name}</b>
          <span>${CFG.author.role}</span>
          <a href="/about/${CFG.author.slug}/">About Oliver</a>
        </div>`;
  const NOTICE = "This is education, not a way to make money. No betting system beats the house edge in the long run, and nothing here is a tip. These are simulations of a fair wheel, not casino results. Play money only. 18+.";
  const ORG = { "@type": "Organization", "@id": `${SITE}/#organization`, name: "Spingala", url: `${SITE}/`, sameAs: ["https://www.tiktok.com/@spingala", "https://www.facebook.com/profile.php?id=61597522924824"], logo: { "@type": "ImageObject", url: `${SITE}/assets/tile-512.png` } };
  const AUTHOR = { "@type": "Person", name: CFG.author.name, url: `${SITE}/about/${CFG.author.slug}/` };
  const DATASET_ID = `${SITE}/lab/#dataset`;
  const crumbsLd = (trail) => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: `${SITE}${t.url}` })) });
  const faqLd = (faq) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })) });

  // A cell for a results table: the exact figure where there is one, the simulated one (marked) where not.
  const plus = (t) => `<span class="nw">+${F.gbp(t)}</span>`; // a target, kept on one line in a table cell
  const cellPct = (x, k) => (x.L.exact ? F.pct2(x.L[k]) : `${F.pct2(x.L[k])} <span class="lab-sim">sim</span>`);
  const cellMean = (x) => F.signed(x.L.mean);
  const simOnlyTag = (x) => (x.L.exact ? "" : ` <span class="lab-sim">simulation only</span>`);
  const moeRange = (xs, key = "moe") => { const v = xs.map((x) => x[key]); const lo = Math.min(...v), hi = Math.max(...v); return lo === hi ? `±${lo.toFixed(2)}` : `±${lo.toFixed(2)} to ±${hi.toFixed(2)}`; };
  const basisLine = (xs) => {
    const sim = xs.filter((x) => !x.L.exact).length;
    const nights = F.int(Math.min(...xs.map((x) => x.sessions)));
    return `${sim === 0 ? "Exact figures, worked out by arithmetic from the Lab's rules." : sim === xs.length ? "Simulated figures; these settings are too large to work out exactly." : `Exact figures, except the rows marked sim, which are simulation only.`} Simulated record: ${nights} nights per row, ${ranLine}, 95% margins ${moeRange(xs)} points. Both sets of figures are in the [download](${CSV_URL}).`;
  };
  // The short line under a table in the "Change one thing" group, where the full source is given once at the top.
  const marginLine = (xs) => {
    const sim = xs.filter((x) => !x.L.exact).length;
    return `${sim === 0 ? "Exact figures." : sim === xs.length ? "Simulation only." : "Exact figures, except the rows marked sim."} 95% margins of the simulated ones ${moeRange(xs)} points.`;
  };

  function page({ slug, url, title, description, social, h1, trail, body, side, jsonld, kind }) {
    const canonical = `${SITE}${url}`;
    const fullTitle = `${title} · Spingala`;
    const extraHead = `<meta property="og:image:type" content="image/jpeg" />\n<meta property="og:image:alt" content="Spingala Lab results: nine roulette systems, simulated on 25 settings each and checked by exact arithmetic." />\n<meta name="twitter:title" content="${esc(fullTitle)}" />\n<meta name="twitter:description" content="${esc(social)}" />\n`;
    const html = shell({
      title: fullTitle, description, canonical, jsonld, ogImage: shareCard, ogDescription: social, extraHead,
      body: `
<article class="article lab">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb">${trail.map((t, i) => (i < trail.length - 1 ? `<a href="${t.url}">${esc(t.name)}</a><span>/</span>` : `<span>${esc(t.name)}</span>`)).join("")}</nav>
    <header class="article-head">
      <p class="label">Lab results</p>
      <h1>${esc(h1)}</h1>
      <p class="byline">By <a href="/about/${CFG.author.slug}/">${CFG.author.name}</a>, ${CFG.author.role} · ${recordDate}</p>
      <p class="notice">${NOTICE}</p>
    </header>
    <div class="article-grid">
      <div class="article-body">
        ${body}
        ${ctaBlock(`lab-${slug}`)}
      </div>
      <aside class="article-side">
        ${side}
        ${authorBox}
      </aside>
    </div>
  </div>
</article>`,
    });
    lint.page({ html, url, title: fullTitle, h1, description, social, kind, shareCard: REL.shareCard, ROOT, SITE });
    return { rel: `${url.replace(/^\//, "")}index.html`, url, html, title, description, lastmod };
  }

  const sideRecord = (current) => `<div class="side-box"><p class="label">In the record</p><ul>${[
    current !== "hub" ? `<li><a href="/lab/">All nine systems</a></li>` : "",
    ...released.filter((id) => id !== current).map((id) => `<li><a href="${urlOf(id)}">${esc(nameOf(id))}</a></li>`),
    current !== "method" ? `<li><a href="/lab/method/">How the figures are made</a></li>` : "",
    `<li><a href="${CSV_URL}">Download the results (CSV)</a></li>`,
  ].join("")}</ul></div>`;

  /* ============================================================================================
     A system page
  ============================================================================================ */
  function systemPage(id) {
    const n = notes[id], c = S[id], sys = L.systems[id], name = sys.name, sn = sentenceName(id, name);
    const d = c.d, nt = c.nt, chart = sys.charts[baseKey];
    const isFree = APP.free.includes(id);
    const settingsAll = Object.values(c.s);
    const knife = (x, what) => `With ${what} the simulated lost-bankroll share is ${F.pct2(x.bust)}, so close to a half that the middle night (${F.result(x.median)}) is not a steady figure: on the other side of the line it is ${F.result(x.medianEitherSide.find((v) => v !== x.median) ?? x.medianEitherSide[0])}.`;

    // -- the standard night in numbers: exact beside simulated
    const sim = (v, m) => `<span>${v}${m ? ` ${m}` : ""}</span>`;
    const fact = (label, main, second) => `<div><dt>${label}</dt><dd><b>${main}</b>${second || ""}</dd></div>`;
    const ex = d.L.exact;
    const facts = [
      fact(`Reached the +${F.gbp(base.target)} target`, F.pct2(d.L.target), ex ? sim(`simulated ${F.pct2(d.target)}`, `±${d.targetMoe.toFixed(2)}`) : sim("simulation only", `±${d.targetMoe.toFixed(2)}`)),
      fact(`Lost the whole ${F.gbp(base.bankroll)}`, F.pct2(d.L.bust), ex ? sim(`simulated ${F.pct2(d.bust)}`, `±${d.bustMoe.toFixed(2)}`) : sim("simulation only", `±${d.bustMoe.toFixed(2)}`)),
      fact(`Still playing after ${base.spins} spins`, F.pct2(d.L.still), ex ? sim(`simulated ${F.pct2(d.stillPlaying)}`) : ""),
      fact("Average night", F.result(d.L.mean), ex ? sim(`simulated ${F.result(d.mean)}`, `±${F.gbp(d.meanMoe)}`) : sim("simulation only", `±${F.gbp(d.meanMoe)}`)),
      fact("Average spins played", F.fixed(d.L.avgSpins, 1), ex ? sim(`simulated ${F.fixed(d.avgSpins, 1)}`) : ""),
      fact("Average total staked", F.gbp(d.L.avgStaked, 0), ex ? sim(`simulated ${F.gbp(d.avgStaked, 0)}`) : ""),
      fact("Cost per £100 staked", `${F.gbp(edge, 2)}`, sim(`the house edge; in this sample ${F.gbp(d.lostPer100, 3)}`, `±${d.lostPer100Moe.toFixed(3)}`)),
      d.medianKnifeEdge ? "" : fact("Middle night", F.result(d.median), sim("simulated")),
      fact("Biggest stake on the middle night", F.gbp(d.biggestStakeMedian), sim("simulated")),
      fact("Nights with a stake cut short by the money left", F.pct2(d.cutByMoney), sim("simulated")),
      d.bustWasAhead === null ? "" : fact("Lost nights that had been ahead at some point", F.pct1(d.bustWasAhead), sim("simulated")),
    ].join("");
    const appLine = `The app's Systems Lab opens on exactly this setting and labels the three outcomes ${APP.hit}, ${APP.bust} and ${APP.still}. ` + (isFree
      ? `${F.cap(sn)} is free to run there${id === "flat" ? ", as is Martingale" : ", as is flat betting"}; the other seven systems need ${APP.pro}.`
      : `${name} is one of the seven Lab systems that need ${APP.pro}. Flat betting and Martingale are free to run.`);

    // -- how the nights end, spin by spin
    const courseRows = chart.course.filter((r) => r[0] % 10 === 0).map((r) => [String(r[0]), F.pct2(r[1]), F.pct2(r[2]), F.pct2(r[3])]);
    const courseFig = figure({
      caption: `**How the nights end, spin by spin.** The gold line rises as nights reach the +${F.gbp(base.target)} target. The red line comes down as nights lose the bankroll. The space left between them is the nights still playing.`,
      chart: C.course(chart.course, { hasTarget: true }),
      src: `Simulated: ${F.int(d.sessions)} nights of ${sn} on the standard setting, ${ranLine}.`,
      tableHtml: table(["After spin", "Reached the target", "Lost the bankroll", "Still playing"], courseRows),
    });

    // -- the biggest stake of the night
    let stakeBlock;
    if (chart.biggestStake.length > 1) {
      stakeBlock = figure({
        caption: `**The biggest stake of the night.** Each column is the share of nights whose largest single stake was that amount.`,
        chart: C.stakes(chart.biggestStake, { other: chart.biggestStakeOther, unit: base.unit }),
        src: `Simulated: ${F.int(d.sessions)} nights of ${sn} on the standard setting, ${ranLine}. Stake sizes seen in fewer than 0.5% of nights are left off${chart.biggestStakeOther > 0 ? ` (${F.pct2(chart.biggestStakeOther)} of nights in all)` : ""}.`,
        tableHtml: table(["Biggest stake", "Share of nights"], chart.biggestStake.map(([pounds, v]) => [F.gbp(pounds), F.pct2(v)])),
      });
    } else {
      stakeBlock = p(`The biggest stake of the night was ${F.gbp(chart.biggestStake[0][0])} in ${F.pct(chart.biggestStake[0][1], 0)} of the ${F.int(d.sessions)} simulated nights. There is no ladder to chart: the stake never changes.`);
    }

    // -- change one thing
    const wheelBet = L.settings.filter((s) => s.families.includes("wheel-bet"));
    const wbRows = wheelBet.map((s) => { const x = N.wrap(sys.settings[s.key], s); return { x, row: [`${WHEEL_LABEL[s.wheel]}, ${BET_LABEL[s.bet].toLowerCase()}${simOnlyTag(x)}`, cellPct(x, "target"), cellPct(x, "bust"), cellMean(x), F.fixed(x.L.avgSpins, 1)] }; });
    const tg = [c.t50, d, c.t250, c.t500];
    const tgRows = tg.map((x) => [`${plus(x.setting.target)}${simOnlyTag(x)}`, cellPct(x, "target"), cellPct(x, "bust"), cellPct(x, "still"), cellMean(x), F.fixed(x.L.avgSpins, 1)]);
    const br = [c.b200, d, c.b1000, c.b2000];
    const brRows = br.map((x) => [`${F.gbp(x.setting.bankroll)}${simOnlyTag(x)}`, F.pct1(x.ceiling), cellPct(x, "target"), cellPct(x, "bust"), cellMean(x), F.gbp(x.L.avgStaked, 0)]);
    const tm = [c.n50, c.n100, nt, c.n500, c.n1000];
    const tmRows = tm.map((x) => [`${F.int(x.setting.spins)}${simOnlyTag(x)}`, cellPct(x, "bust"), F.pct2(x.ahead), cellMean(x), x.medianKnifeEdge ? `${F.signed(x.median)} <span class="lab-sim">see note</span>` : F.signed(x.median)]);
    const tmNotes = tm.filter((x) => x.medianKnifeEdge).map((x) => knife(x, `${F.int(x.setting.spins)} spins`));
    const mx = [c.m50, c.m100, c.m200, d];
    const mxRows = mx.map((x) => [`${F.gbp(x.setting.tableMax)}${simOnlyTag(x)}`, cellPct(x, "target"), cellPct(x, "bust"), cellPct(x, "still"), cellMean(x), F.pct2(x.cutByTable)]);
    const flat = S.flat;
    const laneData = br.map((x, i) => {
      const fx = [flat.b200, flat.d, flat.b1000, flat.b2000][i];
      const dots = [{ name, v: x.L.target, kind: "lead" }];
      if (id !== "flat") dots.push({ name: "Flat betting", v: fx.L.target, kind: "base" });
      return { label: F.gbp(x.setting.bankroll), ceiling: x.ceiling, dots };
    });
    const under = br.filter((x) => x.L.target <= x.ceiling).length;
    const cutAtDefault = d.cutByTable === 0 ? `On the standard setting the ${F.gbp(base.tableMax)} maximum never cut a stake.` : `On the standard setting the ${F.gbp(base.tableMax)} maximum cut a stake in ${F.pct2(d.cutByTable)} of nights.`;
    const wheels = [d, c.american, c.french];

    const change = `
<h2 id="change-one-thing">Change one thing</h2>
${p(`Each table below keeps the standard night and changes a single setting. That gives ${c.settingsCount} settings for ${sn} in all, ${c.simOnlyCount ? `${c.exactCount} of them checked by exact arithmetic and ${F.word(c.simOnlyCount)} resting on simulation alone` : "every one of them checked by exact arithmetic"}.`)}
${source(`For every table in this section: exact figures are worked out by arithmetic from the Lab's rules. ${c.simOnlyCount ? "Rows marked sim are simulation only. " : ""}The simulated record is ${F.int(Math.min(...settingsAll.map((x) => x.sessions)))} nights per row, ${ranLine}. Both sets of figures are in the [download](${CSV_URL}).`)}
<h3 id="bankroll">The bankroll, under the ceiling</h3>
${p(`No way of staking can reach a +${F.gbp(base.target)} target more often than the bankroll divided by the bankroll plus the target. The dashed mark in each lane is that ceiling. ${under === br.length ? `${F.cap(sn)} sits under it at every one of the ${F.word(br.length)} sizes.` : `${F.cap(sn)} sits under it at ${under} of the ${br.length} sizes.`}`)}
${figure({
      caption: `**Share of nights that reached +${F.gbp(base.target)}, by bankroll.** ${id === "flat" ? "The gold dot is flat betting." : `The gold dot is ${sn}; the pale dot is flat betting, for comparison.`}`,
      chart: C.lanes(laneData),
      src: marginLine(br),
      tableLabel: "Show as a table",
      tableHtml: table(["Bankroll", "Ceiling", "Reached target", "Lost bankroll", "Average night", "Staked"], brRows, "lab-wide lab-six"),
    })}
<h3 id="wheel-and-bet">The wheel and the bet</h3>
${table(["Wheel and bet", "Reached target", "Lost bankroll", "Average night", "Spins"], wbRows.map((r) => r.row), "lab-wide")}
${source(marginLine(wbRows.map((r) => r.x)) + ` Spins is the average number played. Every £100 staked costs the wheel's house edge: ${F.gbp(L.price.byWheel.european.edgePer100, 2)} on a European wheel, ${F.gbp(L.price.byWheel.american.edgePer100, 2)} on an American one and ${F.gbp(L.price.byWheel.french.edgePer100, 2)} on red with la partage.`)}
<h3 id="target">The target</h3>
${table(["Stand up at", "Reached target", "Lost bankroll", "Still playing", "Average night", "Spins"], tgRows, "lab-wide lab-six")}
${source(marginLine(tg))}
<h3 id="time">Time at the table, with no target</h3>
${p(`Here the night has no stopping point except the last spin or the last pound, so nothing is reached and the question is how the money holds up.`)}
${table(["Spins allowed", "Lost bankroll", "Finished ahead", "Average night", "Middle night"], tmRows, "lab-wide")}
${tmNotes.length ? source(tmNotes.join(" ")) : ""}
${source(marginLine(tm) + " Finished ahead and middle night are simulated in every row.")}
<h3 id="table-maximum">The table maximum</h3>
${table(["Table max", "Reached target", "Lost bankroll", "Still playing", "Average night", "Cut by limit"], mxRows, "lab-wide lab-six")}
${source(`Cut by limit is the share of nights in which the table maximum held a stake below what the plan asked for; it is simulated in every row. ${cutAtDefault} ${marginLine(mx)}`)}`;

    // -- one night, picked by rule
    const sp = sys.samplePath;
    const spEnd = sp.path[sp.path.length - 1], spSpins = sp.path.length - 1;
    const nightFig = figure({
      caption: `This is the first night of the first run of this record. It was picked by that rule, not by eye. It ${spEnd >= base.bankroll + base.target ? `reached the target after ${spSpins} spins` : spEnd <= 0 ? `lost the bankroll on spin ${spSpins}` : `was still going after ${spSpins} spins, at ${F.gbp(spEnd)}`}.`,
      chart: C.night(sp.path, { bankroll: base.bankroll, target: base.target }),
      src: `Simulated: night 1 of run ${sp.batch}, ${sn} on the standard setting, ${prettyDate(L.batches.find((b) => b.id === sp.batch).ranOn)}. One night shows what a night can look like, and nothing about how often.`,
      tableHtml: table(["Spin", "Bankroll"], sp.path.map((v, i) => [String(i), F.gbp(v)]).filter((r, i, a) => a.length <= 40 || i % 5 === 0 || i === a.length - 1)),
    });

    // -- questions: three from the data, the rest written for this system
    const bigger = c.b2000.L.bust < c.b200.L.bust;
    const tFaq = [
      { q: `What is the success rate of ${sn} in roulette?`, a: `It depends on the target, the bankroll and the time allowed, so one figure only means something with its settings beside it. On the standard night (${STD}) ${sn} ${N.MACROS.outcome(d)}. ${d.L.exact ? N.MACROS.simCheck(d) : ""} The tables on this page give the same three figures for other targets, bankrolls, wheels and bets.` },
      { q: `Does a bigger bankroll change how ${sn} does?`, a: `${bigger ? "It makes losing the whole bankroll rarer, and it does not lower the price." : "It changes the shape of the night, and it does not lower the price."} With ${F.gbp(c.b200.setting.bankroll)} behind a +${F.gbp(base.target)} target, ${sn} ${N.MACROS.outcome(c.b200)}. With ${F.gbp(c.b2000.setting.bankroll)} it ${N.MACROS.outcome(c.b2000)}. No plan can pass the ceiling for its bankroll, which is ${F.pct1(c.b200.ceiling)} and ${F.pct1(c.b2000.ceiling)} for those two.` },
      { q: `Is ${sn} different on an American or a French wheel?`, a: `The rule is the same and the price is not. On a European single-zero wheel ${sn} ${N.MACROS.outcome(d)}. On an American double-zero wheel it ${N.MACROS.outcome(c.american)}. On a French wheel with la partage it ${N.MACROS.outcome(c.french)}. Every £100 staked costs the house edge: ${F.gbp(L.price.byWheel.european.edgePer100, 2)}, ${F.gbp(L.price.byWheel.american.edgePer100, 2)} and ${F.gbp(L.price.byWheel.french.edgePer100, 2)} on the three wheels.` },
    ];
    const faq = [...tFaq, ...n.faq];
    const url = urlOf(id);
    const guide = n.guide ? guideUrl(n.guide) : null;

    const body = `
        <p class="answer">${inline(n.answer)}</p>
        ${nextStep(`lab-${n.slug}`)}
        ${n.more ? p(n.more) : ""}
        <h2 id="rule">The rule, as the Lab plays it</h2>
        ${md(n.rule)}
        ${guide ? p(`[${n.guideText}](${guide})`) : ""}
        <h2 id="in-numbers">The standard night in numbers</h2>
        <dl class="lab-facts">${facts}</dl>
        ${d.medianKnifeEdge ? source(knife(d, "this setting")) : ""}
        ${source(`Standard setting: ${STD_LONG}. The larger figure is exact where one exists, worked out by arithmetic from the Lab's rules. Simulated: ${F.int(d.sessions)} nights, ${ranLine}, with 95% margins. Why the cost is the same for every system is answered [on the main Lab results page](/lab/#house-edge).`)}
        ${p(appLine)}
        ${courseFig}
        <h2 id="what-stands-out">What stands out</h2>
        ${md(n.notes)}
        ${stakeBlock}
        ${change}
        <h2 id="one-night">One night, picked by rule</h2>
        ${nightFig}
        <h2 id="faq">Questions people ask</h2>
        ${faqBlock(faq)}
        ${sourcesBlock([
          { title: "How the simulated Lab results are made: method, checks and limits", url: "/lab/method/" },
          { title: `Every result for all nine systems (CSV, ${F.int(L.totals.settingsPrinted)} rows)`, url: CSV_URL },
          ...(guide ? [{ title: all.find((g) => g.slug === n.guide).title, url: guide }] : []),
          PAPER,
          { title: "GambleAware, safer gambling information", url: "https://www.begambleaware.org" },
        ])}`;
    const side = `${sideRecord(id)}
        <div class="side-box"><p class="label">Read with this</p><ul>${guide ? `<li><a href="${guide}">${esc(all.find((g) => g.slug === n.guide).title)}</a></li>` : ""}<li><a href="${guideUrl("systems-lab")}">The Systems Lab in the app</a></li><li><a href="${guideUrl("how-to-set-a-roulette-bankroll")}">How to set a roulette bankroll</a></li></ul></div>`;
    const trail = [{ name: "Spingala", url: "/" }, { name: "Lab results", url: "/lab/" }, { name, url }];
    const jsonld = [
      { "@context": "https://schema.org", "@type": "Article", headline: n.title, description: n.description, datePublished: firstLive, dateModified: modified, mainEntityOfPage: `${SITE}${url}`, inLanguage: "en-GB", image: shareCard, author: AUTHOR, publisher: ORG, isBasedOn: { "@id": DATASET_ID } },
      crumbsLd(trail), faqLd(faq),
    ];
    return page({ slug: n.slug, url, title: n.title, description: n.description, social: n.social, h1: n.h1, trail, body, side, jsonld, kind: "system" });
  }

  /* ============================================================================================
     The hub
  ============================================================================================ */
  function hubPage() {
    const M = S.martingale, tot = L.totals, ch = L.checks;
    const eu = L.price.byWheel.european, am = L.price.byWheel.american, fr = L.price.byWheel.french;
    const allCells = tot.settingsPrinted;
    const title = `Roulette System Simulation Results: ${Math.floor(tot.sessions / 1e6)} Million Nights`;
    const h1 = "Nine roulette systems, simulated on 25 settings each";
    const description = `The Spingala Lab record: ${F.word(tot.systems)} roulette betting systems, ${tot.settingsPerSystem} settings each, ${F.int(tot.sessions)} simulated nights, ${ch.exact.settingsChecked} of ${allCells} results checked by exact arithmetic.`;
    const social = `${F.cap(F.word(tot.systems))} roulette betting systems, ${tot.settingsPerSystem} settings each, simulated and set beside exact arithmetic. The method and the full data are on the page.`;
    const relNames = F.list(released.map((id) => `[${sentenceName(id, nameOf(id))}](${urlOf(id)})`));

    // what is in the record
    const fam = (f) => L.settings.filter((s) => s.families.includes(f));
    const uniq = (a) => [...new Set(a)];
    const wb = fam("wheel-bet");
    const gridRows = [
      ["The wheel and the bet", `European and American wheels on ${F.list(uniq(wb.map((s) => BET_WORDS[s.bet])))}; French la partage on red`, String(wb.length)],
      ["The target", F.list(uniq(fam("target").map((s) => s.target)).sort((a, b) => a - b).map((t) => (t ? plus(t) : "none"))), String(fam("target").length)],
      ["The bankroll", F.list(uniq(fam("bankroll").map((s) => s.bankroll)).sort((a, b) => a - b).map((b) => F.gbp(b))), String(fam("bankroll").length)],
      ["Spins allowed, with no target", F.list(uniq(fam("spins").map((s) => s.spins)).sort((a, b) => a - b).map((n) => F.int(n))), String(fam("spins").length)],
      ["The table maximum", F.list(uniq(fam("table-max").map((s) => s.tableMax)).sort((a, b) => a - b).map((m) => F.gbp(m))), String(fam("table-max").length)],
    ];

    // the ceiling
    const bks = ["b200", "d", "b1000", "b2000"];
    const lanes = [], ceilRows = [], fullRows = [];
    let underCeiling = 0, ceilingCells = 0;
    for (const alias of bks) {
      const rows = ids.map((id) => ({ id, name: nameOf(id), f: S[id][alias], x: S[id][alias] }));
      const ceiling = rows[0].x.ceiling, bank = rows[0].x.setting.bankroll;
      for (const r of rows) { ceilingCells++; if (r.x.L.target <= ceiling) underCeiling++; }
      const lead = F.leaders(rows);
      const leadIds = lead.rows.map((r) => r.id);
      lanes.push({ label: F.gbp(bank), ceiling, dots: rows.map((r) => ({ name: r.name, v: r.x.L.target, kind: leadIds.includes(r.id) ? "lead" : r.id === "flat" ? "base" : "plain" })) });
      const fx = S.flat[alias];
      const one = (r) => `${linkSys(r.id)} <span class="nw">${cellPct(r.x, "target")}</span>`;
      ceilRows.push([F.gbp(bank), F.pct1(ceiling), lead.rows.map(one).join("<br>") + (lead.rows.length > 1 ? `<span class="lab-sim lab-under">level within the margin</span>` : ""), F.pct2(fx.L.target)]);
      for (const r of rows) fullRows.push([F.gbp(bank), esc(r.name) + simOnlyTag(r.x), F.pct2(r.x.L.target), F.pct2(r.x.L.bust), F.signed(r.x.L.mean)]);
    }

    // the standard night, nine systems
    const std = ids.map((id) => ({ id, x: S[id].d })).sort((a, b) => b.x.L.target - a.x.L.target);
    const stdAllExact = std.every((r) => r.x.L.exact);
    const stdRows = std.map((r) => [linkSys(r.id) + simOnlyTag(r.x), F.pct2(r.x.L.target), F.pct2(r.x.L.bust), F.pct2(r.x.L.still), F.signed(r.x.L.mean)]);

    // the price
    const priceRows = ids.map((id) => ({ id, name: nameOf(id), ...L.price.bySystemSingleZero[id] }));
    const inside = L.price.systemsContainingEdge;
    const priceNights = priceRows[0].sessions;
    const samePriceNights = priceRows.every((r) => r.sessions === priceNights);

    const faq = [
      { id: "house-edge", q: "Does any betting system change the house edge?", a: `No. A betting system decides how much goes on the next spin. It has no say in where the ball lands, so every £100 staked costs the wheel's edge whatever the plan: ${F.gbp(eu.edgePer100, 2)} on a single-zero wheel. In this record ${F.int(eu.sessions)} simulated single-zero nights across ${F.word(tot.systems)} systems lost ${F.gbp(eu.lostPer100, 4)} per £100 staked, give or take ${F.gbp(eu.lostPer100Moe, 4)}, and the margin for ${inside === priceRows.length ? `each of the ${F.word(priceRows.length)} systems taken alone contains the house edge` : `${inside} of the ${priceRows.length} systems taken alone contains the house edge`}. What a system changes is how the cost arrives: in small regular amounts, or in rare large ones.` },
      { q: "Is this real casino data?", a: `No. It is a simulation of a fair wheel, run on Spingala's own code, with the rules of the app's Systems Lab. No casino, no table and no player supplied any of it. A real night also has things a simulation leaves out: table minimums, chip sizes, tiredness and changes of mind. The [method](/lab/method/) lists what is left out.` },
      { q: "How is this different from running the Systems Lab in the app?", a: `The rules are the same, checked night for night. The Lab runs up to ${F.int(APP.maxNights)} nights at a time (${F.int(APP.defaultNights)} by default), which shows the shape of a night to within about a point. This record holds ${F.int(perSetting)} simulated nights or more for every setting, which brings the margin down to about a tenth of a point, and sets an exact figure beside ${ch.exact.settingsChecked} of the ${allCells} results. In the Lab, flat betting and Martingale are free to run and the other seven systems need ${APP.pro}.` },
      { q: "What does exact mean on these pages?", a: `It means the figure was worked out by arithmetic, with no random numbers. For a given system and setting, the calculation follows every possible night spin by spin and adds up the probability of each ending. Where that can be done (${ch.exact.settingsChecked} of the ${allCells} results) the exact figure is the one the page leads with, and the simulated one is shown beside it with its margin. The other ${ch.exact.settingsTooLarge} have too many possible paths to compute and are marked simulation only.` },
      { q: "What is the ceiling?", a: `The most often any staking plan can reach a profit target on a game that pays no better than fair odds: the bankroll divided by the bankroll plus the target. With ${F.gbp(base.bankroll)} and a +${F.gbp(base.target)} target that is ${F.pct1(M.d.ceiling)}. It follows from two facts: a night cannot end below nothing, and the average night cannot be a profit.` },
      { q: "Can I check a figure myself?", a: `Yes, three ways. Run the same setting in the app's Systems Lab, which opens on the standard night used here. Compare any row with the [CSV download](${CSV_URL}), which has the simulated and exact figures side by side. Or rebuild a block of nights from its label with the recipe and test vector on the [method page](/lab/method/).` },
    ];

    const body = `
        <p class="answer">${inline(`Spingala's Lab record holds ${F.int(tot.sessions)} simulated nights of roulette: ${F.word(tot.systems)} betting systems on ${tot.settingsPerSystem} settings each, with ${ch.exact.settingsChecked} of the ${allCells} results also worked out exactly. On the standard night, Martingale ${N.MACROS.outcome(M.d)}.`)}</p>
        ${nextStep("lab")}
        ${p(`The standard night is the Systems Lab's own default: ${STD}. Across ${F.int(eu.sessions)} simulated single-zero nights, every £100 staked lost ${F.gbp(eu.lostPer100, 4)}, give or take ${F.gbp(eu.lostPer100Moe, 4)}. The house edge is ${F.gbp(eu.edgePer100, 4)}.`)}
        <h2 id="standard-night">The standard night, all nine</h2>
        ${p(`How that same night ends for each system, with a ${F.gbp(base.tableMax)} table maximum. In the app the three outcomes are labelled ${APP.hit}, ${APP.bust} and ${APP.still}.`)}
        ${table(["System", "Reached target", "Lost bankroll", "Still playing", "Average night"], stdRows, "lab-wide")}
        ${source(`${stdAllExact ? "Exact figures, worked out by arithmetic from the Lab's rules." : "Exact figures unless marked."} Simulated record: ${F.int(perSetting)} nights per system, ${ranLine}, 95% margins ${moeRange(std.map((r) => r.x))} points. Both sets of figures are in the [download](${CSV_URL}).`)}
        ${p(`Which of these suits which kind of night is a different question, and the [guide to choosing between the nine systems](${guideUrl("best-roulette-betting-system")}) takes it on.`)}
        <h2 id="ceiling">The ceiling no plan can pass</h2>
        ${p(`No way of staking can turn ${F.gbp(base.bankroll)} into ${F.gbp(base.bankroll + base.target)} more often than ${F.pct1(M.d.ceiling)} of the time. The reason is short. A night cannot end below nothing, and the wheel pays slightly less than fair odds, so the average night cannot be a profit. A plan that got ${F.gbp(base.target)} ahead more often than ${base.bankroll === 5 * base.target ? "five nights in six" : `${F.pct1(M.d.ceiling)} of the time`} would average a profit even if it lost the whole ${F.gbp(base.bankroll)} on every other night. So the ceiling is the bankroll divided by the bankroll plus the target.`)}
        ${figure({
          caption: `**Share of nights that reached +${F.gbp(base.target)}, by bankroll.** Each dot is one of the ${F.word(ids.length)} systems. The dashed mark is the ceiling for that bankroll. Gold marks the system that reached the target most often; the named pale dot is flat betting.`,
          chart: C.lanes(lanes),
          src: `Exact figures where they exist, simulated otherwise (${F.int(perSetting)} nights per dot, ${ranLine}). Setting: the standard night with the bankroll changed. ${underCeiling === ceilingCells ? `All ${ceilingCells}` : `${underCeiling} of the ${ceilingCells}`} results sit under their ceiling.`,
          tableLabel: `Show all ${ids.length} systems as a table`,
          tableHtml: table(["Bankroll", "System", "Reached target", "Lost bankroll", "Average night"], fullRows),
        })}
        <h3 id="most-often">Which system reached the target most often</h3>
        ${table(["Bankroll", "Ceiling", "Most often", "Flat betting"], ceilRows)}
        ${source(`Share of nights that reached +${F.gbp(base.target)}, exact where it can be worked out and simulated where marked sim (${F.int(perSetting)} nights per system, ${ranLine}). A system is only named as reaching the target most often when exact figures settle it, or when the gap is larger than the two 95% margins added together. Otherwise the systems are shown as level.`)}
        ${p(`The progressions crowd up against the ceiling and flat betting stays where it is, because flat betting at ${F.gbp(base.unit)} a spin never puts enough on the table to use a bigger bankroll. Getting close to the ceiling is not a saving. It is bought with the nights that lose everything, which is why the full table sets the lost bankrolls and the average night beside every one of these shares.`)}
        <h2 id="price">The price</h2>
        ${p(`A betting system decides how much goes on the next spin. It does not touch the wheel, so the cost of every £100 staked is the wheel's house edge: ${F.gbp(eu.edgePer100, 2)} with one zero. The chart sets each system's simulated cost, pooled over all of its single-zero settings, against that line.`)}
        ${figure({
          caption: `**Lost per £100 staked, with its 95% margin.** ${inside === priceRows.length ? `All ${F.word(inside)}` : `${F.cap(F.word(inside))} of the ${F.word(priceRows.length)}`} margins contain the house edge.`,
          chart: C.price(priceRows.map((r) => ({ name: r.name, v: r.lostPer100, moe: r.lostPer100Moe })), { edge: eu.edgePer100 }),
          src: `Simulated: ${samePriceNights ? `${F.int(priceNights)} nights per system` : "every single-zero night of each system"}, pooled over the ${priceRows[0].settings} single-zero settings without la partage, ${ranLine}. House edge: 1/37 of every stake, ${F.gbp(eu.edgePer100, 4)} per £100.`,
          tableHtml: table(["System", ...(samePriceNights ? [] : ["Nights"]), "Lost per £100 staked", "95% margin", "Contains the house edge"], priceRows.map((r) => [esc(r.name), ...(samePriceNights ? [] : [F.int(r.sessions)]), F.gbp(r.lostPer100, 4), `±${r.lostPer100Moe.toFixed(4)}`, r.containsEdge ? "yes" : "no"])),
        })}
        ${p(`Pooled over every system, the three wheel rules come out as follows. ${F.int(eu.sessions)} single-zero nights lost ${F.gbp(eu.lostPer100, 4)} per £100 staked (±${eu.lostPer100Moe.toFixed(4)}), against an edge of ${F.gbp(eu.edgePer100, 4)}. ${F.int(am.sessions)} double-zero nights lost ${F.gbp(am.lostPer100, 4)} (±${am.lostPer100Moe.toFixed(4)}), against ${F.gbp(am.edgePer100, 4)}. ${F.int(fr.sessions)} nights on red with la partage lost ${F.gbp(fr.lostPer100, 4)} (±${fr.lostPer100Moe.toFixed(4)}), against ${F.gbp(fr.edgePer100, 4)}. The wheel is the one setting in this record that changes the price.`)}
        <h2 id="in-the-record">What is in the record</h2>
        ${p(`Each system is played on the Systems Lab's own default night, then on ${tot.settingsPerSystem - 1} more where one thing is changed at a time. Every one of the ${allCells} results has at least ${F.int(L.threshold)} simulated nights behind it.`)}
        ${table(["What changes", "Values in the record", "Settings"], gridRows)}
        ${source(`The default night appears in four of the five rows, so the rows add up to more than ${tot.settingsPerSystem}. The full list is on the [method page](/lab/method/).`)}
        ${p(`The pages for ${relNames} set out all ${tot.settingsPerSystem} settings, with what stands out for that system. Every system is in the [download](${CSV_URL}).`)}
        <h2 id="checks">How the record is checked</h2>
        ${p(`**Against the app.** The simulator behind this record was run side by side with the Systems Lab's own code, from the version of the app that is on the App Store and Google Play, on the same stream of random numbers: ${F.int(ch.parity.settingsCompared)} settings, ${F.int(ch.parity.sessionsPerSetting)} nights each. ${ch.parity.failures === 0 ? `All ${F.int(ch.parity.sessionsCompared)} nights ended on exactly the same amount.` : ""}`)}
        ${p(`**Against exact arithmetic.** For ${ch.exact.settingsChecked} of the ${allCells} results the true probabilities can be worked out with no random numbers at all, by following every possible night. Those are the exact figures on these pages. The other ${ch.exact.settingsTooLarge} are too large to compute and are marked simulation only.`)}
        ${p(`**Against chance.** A 95% margin is meant to miss about one time in twenty. In this record ${ch.margins.outcome.outside} of the ${ch.margins.outcome.compared} simulated shares that can be set against an exact figure sit outside their margin, and ${ch.margins.price.outside} of the ${ch.margins.price.compared} simulated prices sit outside theirs. One in twenty would be ${Math.round(ch.margins.outcome.compared / 20)} and ${Math.round(ch.margins.price.compared / 20)}.`)}
        ${p(`The [method page](/lab/method/) has the rules of all nine systems, the recipe for the random numbers with a test vector, and the limits.`)}
        <h2 id="runs">The runs so far</h2>
        ${table(["Run", "Date", "Nights per setting", "Nights in the run"], L.batches.map((b) => [esc(b.id), prettyDate(b.ranOn), F.int(b.sessionsPerSetting), F.int(b.sessions)]))}
        ${p(`${L.batches.length === 1 ? "The record so far is one run" : `The record so far is ${F.word(L.batches.length)} runs, added together`}, ${F.int(tot.spins)} spins in all. A run is never repeated or replaced, and its random numbers are fixed by a label before it starts, so no result can be picked. The wheel does not change from one run to the next, so the figures should not either: more nights only narrow the margins.`)}
        ${p(`[Download every result as a CSV file](${CSV_URL}): one row per system and setting, ${F.int(allCells)} rows, with the simulated and exact figures side by side.`)}
        <h2 id="faq">Questions people ask</h2>
        ${faqBlock(faq)}
        ${sourcesBlock([
          { title: "How the simulated Lab results are made: method, checks and limits", url: "/lab/method/" },
          { title: "xoshiro128** random number generator, by David Blackman and Sebastiano Vigna (public domain)", url: "https://prng.di.unimi.it/" },
          PAPER,
          { title: "GambleAware, safer gambling information", url: "https://www.begambleaware.org" },
        ])}`;
    const trail = [{ name: "Spingala", url: "/" }, { name: "Lab results", url: "/lab/" }];
    const jsonld = [
      {
        "@context": "https://schema.org", "@type": "Dataset", "@id": DATASET_ID, name: "Spingala Lab record: simulated roulette betting systems", description,
        url: `${SITE}/lab/`, inLanguage: "en-GB", isAccessibleForFree: true, creator: ORG, publisher: ORG,
        datePublished: firstLive, dateModified: modified, temporalCoverage: L.firstRun === L.lastRun ? L.firstRun : `${L.firstRun}/${L.lastRun}`,
        measurementTechnique: "Monte Carlo simulation of a fair roulette wheel, checked against exact calculation",
        variableMeasured: ["Share of simulated nights that reached the profit target", "Share of simulated nights that lost the whole bankroll", "Share of simulated nights still playing at the last spin", "Average result of a night in pounds", "Pounds lost per £100 staked"],
        keywords: ["roulette", "betting systems", "simulation", "Martingale", "Labouchere", "Fibonacci", "d'Alembert", "Paroli", "Oscar's Grind", "1-3-2-6", "house edge"],
        distribution: [{ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${SITE}${CSV_URL}` }],
      },
      crumbsLd(trail), faqLd(faq),
    ];
    return page({ slug: "hub", url: "/lab/", title, description, social, h1, trail, body, side: sideRecord("hub"), jsonld, kind: "hub" });
  }

  /* ============================================================================================
     The method page
  ============================================================================================ */
  function methodPage() {
    const tot = L.totals, ch = L.checks, tv = L.testVector, M = S.martingale;
    const title = "How the Roulette Simulation Is Run: Method and Limits";
    const h1 = "How the simulated Lab results are made";
    const description = `How Spingala's roulette system simulation is run: the nine rules, the random number recipe with a test vector, the exact check, the margins and the limits.`;
    const social = "The rules, the random number recipe with a test vector, the exact check and the limits behind Spingala's simulated roulette record.";
    const settingRows = L.settings.map((s) => [WHEEL_LABEL[s.wheel], BET_LABEL[s.bet], F.gbp(s.bankroll), F.gbp(s.tableMax), F.int(s.spins), s.target ? plus(s.target) : "none"]);
    const rules = [
      ["Flat betting", "One unit on every spin. Nothing changes after a win or a loss."],
      ["Martingale", "Start on one unit. After a loss, double the stake. After a win, back to one unit."],
      ["Grand Martingale", "Start on one unit. After a loss, double the stake and add one unit. After a win, back to one unit."],
      ["Fibonacci", "Stakes follow 1, 1, 2, 3, 5, 8, 13, 21 units and so on, each the sum of the two before. After a loss, one step up. After a win, two steps back; a win on any of the first three steps goes back to the start."],
      ["d'Alembert", "Start on one unit. After a loss, add one unit. After a win, take one unit off, never going below one."],
      ["Labouchere", "Start with the line 1, 2, 3, 4. The stake is the first number plus the last, or the only number if one is left. After a win, cross off both. After a loss, write the units just staked on the end. An empty line starts again at 1, 2, 3, 4."],
      ["Paroli", "Start on one unit. After a win, double the stake; after three wins in a row, back to one unit. After a loss, back to one unit."],
      ["Oscar's Grind", "Play in series that each aim to finish one unit ahead. Start on one unit. After a loss, keep the stake. After a win, raise it by one unit, but never stake more than the series needs to finish one unit ahead. When it does, start a new series on one unit."],
      ["1-3-2-6", "Stake 1, 3, 2 and 6 units in turn. After a win, move to the next step, and after the fourth step go back to the first. After any loss, back to the first step."],
    ];
    const sysOrder = ["flat", "martingale", "grand-martingale", "fibonacci", "dalembert", "labouchere", "paroli", "oscars-grind", "1326"].filter((id) => L.systems[id]);
    if (sysOrder.length !== rules.length || sysOrder.some((id, i) => nameOf(id) !== rules[i][0])) throw new Error("lab: the method page's rules table does not match the systems in the export");
    const exactRows = sysOrder.map((id) => [linkSys(id), `${L.systems[id].exactChecked} of ${Object.keys(L.systems[id].settings).length}`]);
    const blocks = tv.blocksPerSetting;
    const firstTen = tv.firstTen.map((v) => (v > 0 ? `+${v}` : String(v).replace("-", "\u2212"))).join(", ");
    const csvCols = csvColumns();

    const body = `
        <p class="answer">${inline(`Every figure in the Lab results comes from a simulation of at least ${F.int(L.threshold)} nights per setting on a fair wheel, or from an exact calculation that uses no random numbers at all. Both follow the rules of Spingala's Systems Lab, and the simulation was checked against the app's own code, night for night.`)}</p>
        ${nextStep("lab-method")}
        ${p(`This page sets out what a night is, the rules of the nine systems, the recipe for the random numbers with a test vector, the three checks, and what is left out.`)}
        <h2 id="one-night">What one night is</h2>
        ${p(`A night starts with a bankroll and a betting system. Before each spin the system names a stake. The wheel is spun, the bet wins or loses, the bankroll moves, and the system reads the result to decide the next stake. After every spin two things are checked, in this order: if there is a target and the bankroll has reached it, the night ends as reached the target; if the bankroll is at nothing, the night ends as lost the bankroll. A night that gets through its last spin without either is still playing.`)}
        ${p(`One bet type is placed per night: red, a dozen, a corner, a split or a single number, paying 1, 2, 8, 17 and 35 to 1. On the French wheel an even-money bet loses only half its stake when zero lands (la partage). For the system's purposes that half-loss counts as a loss.`)}
        <h2 id="settings">The standard night and the 25 settings</h2>
        ${p(`The standard night is the Systems Lab's own default, so a reader can open the app and see the same setting: ${STD_LONG}. The other ${tot.settingsPerSystem - 1} settings change one thing at a time. The unit is ${F.gbp(base.unit)} throughout.`)}
        ${asTable(`Show all ${L.settings.length} settings`, table(["Wheel", "Bet", "Bankroll", "Table max", "Spins", "Target"], settingRows, "lab-six"))}
        <h2 id="rules">The nine rules, as the app plays them</h2>
        ${table(["System", "Rule"], rules.map(([a, b]) => [esc(a), esc(b)]), "lab-rules")}
        ${p(`**When a stake cannot be covered.** The stake placed is the smallest of three amounts: what the system asks for, the table maximum, and the money left. The night carries on with the smaller stake, as it would have to at a real table. The two plans that keep a running tally, Labouchere's line and the series in Oscar's Grind, write down what was really staked; the others move on from the stake they asked for. The record counts the nights in which the table limit cut a stake and the nights in which the money did.`)}
        <h2 id="recipe">The recipe for the random numbers</h2>
        ${p(`The nights are made in blocks of ${F.int(tv.sessionsPerBlock)}, and every block has a label written before it is run. The label fixes the block's random numbers, so a block gives the same nights every time and no result can be picked afterwards. With the rules above and the steps below, a block can be rebuilt in any programming language.`)}
        <ol class="lab-recipe">
          <li>${inline(`**The label.** Plain text naming the record version, the run, the system, the setting and the block number, for example \`${tv.label}\`. The setting reads: wheel, bet, bankroll, unit, table maximum, spins allowed, target (0 for none).`)}</li>
          <li>${inline(`**The seed.** Take the SHA-256 hash of the label as UTF-8 text. Read its first 16 bytes as four unsigned 32-bit numbers, least significant byte first. Those four numbers are the starting state. (If all four were zero the first would be set to 1.)`)}</li>
          <li>${inline(`**The generator.** xoshiro128** version 1.1, by David Blackman and Sebastiano Vigna, which its authors placed in the public domain. Each call gives one unsigned 32-bit number.`)}</li>
          <li>${inline(`**From a number to a pocket.** One number is drawn per spin and none at any other time. Divide it by 4,294,967,296, multiply by the number of pockets (37, or 38 on the American wheel) and round down. That is the pocket.`)}</li>
          <li>${inline(`**Zero pockets first.** Pocket 0 is the zero, and on the American wheel pockets 0 and 1 are the two zeros. The bet wins when the pocket, after taking off the zeros, is lower than the count of numbers the bet covers: 18 for red, 12 for a dozen, 4 for a corner, 2 for a split, 1 for a single number. On a fair wheel it does not matter which numbers a bet covers, only how many.`)}</li>
          <li>${inline(`**Nights in order.** The ${F.int(tv.sessionsPerBlock)} nights of a block are played one after another from the same stream: each night carries on from the number where the last one stopped. A setting's foundation run is ${blocks} blocks, numbered from 0.`)}</li>
        </ol>
        <h3 id="test-vector">A test vector</h3>
        ${p(`To check a rebuild, here is block 0 of run ${tv.batch} for Martingale on the standard night.`)}
        <dl class="lab-facts lab-vector">
          <div><dt>Label</dt><dd><code>${esc(tv.label)}</code></dd></div>
          <div><dt>Starting state, four 32-bit numbers</dt><dd><code>${tv.seedWords.join(", ")}</code></dd></div>
          <div><dt>First ${F.word(tv.firstDraws.length)} numbers drawn</dt><dd><code>${tv.firstDraws.map((x) => x.draw).join(", ")}</code></dd></div>
          <div><dt>The pockets they become</dt><dd><code>${tv.firstDraws.map((x) => x.pocket).join(", ")}</code></dd></div>
          <div><dt>Results of the first ten nights, in pounds</dt><dd><code>${firstTen}</code></dd></div>
          <div><dt>Block 0: how its ${F.int(tv.sessionsPerBlock)} nights ended</dt><dd>${F.int(tv.totals.reached)} reached the target, ${F.int(tv.totals.bust)} lost the bankroll, ${F.int(tv.totals.stillPlaying)} still playing</dd></div>
          <div><dt>Block 0: spins, stakes and result</dt><dd>${F.int(tv.totals.spins)} spins, ${F.gbp(tv.totals.stakedPounds, 0)} staked, ${F.result(tv.totals.netPounds, 0)} in all</dd></div>
          <div><dt>All ${blocks} blocks of that setting</dt><dd>${F.int(tv.settingTotals.reached)} reached the target, ${F.int(tv.settingTotals.bust)} lost the bankroll, ${F.int(tv.settingTotals.stillPlaying)} still playing</dd></div>
        </dl>
        <h2 id="checks">The three checks</h2>
        ${p(`**The app.** The simulator was run beside the Systems Lab's own code from the app that is on the App Store and Google Play, feeding both the same stream of random numbers: ${F.int(ch.parity.settingsCompared)} settings (every one in the record, the French wheel on the other four bets, and two awkward ones with odd bankrolls, odd units and low table limits), ${F.int(ch.parity.sessionsPerSetting)} nights each. A setting passes only if every night ends on exactly the same amount. ${ch.parity.failures === 0 ? `All ${F.int(ch.parity.sessionsCompared)} nights matched.` : ""} The record is not added to unless this check passes.`)}
        ${p(`**Exact arithmetic.** For a given system and setting, a night can only be in so many states: an amount of money and a position in the system's plan. The exact calculation starts with all the probability on the opening state and moves it forward one spin at a time, splitting it between win and loss, until every path has ended or the last spin is reached. That gives the true share of nights that reach the target, lose the bankroll or are still playing, and the true average. It can be done for ${ch.exact.settingsChecked} of the ${tot.settingsPrinted} results. The other ${ch.exact.settingsTooLarge} have too many states and are marked simulation only wherever they appear.`)}
        ${table(["System", "Settings checked exactly"], exactRows)}
        ${p(`**The house edge.** Whatever the staking plan, on a fair wheel the result of a night plus the house edge times the amount staked averages nothing. Every setting in every run is tested against that before it is stored, and again before anything is published.`)}
        <h2 id="margins">What a margin means</h2>
        ${p(`A simulated share is an estimate, and its 95% margin says how far it is likely to be from the truth. For Martingale on the standard night the simulated share that reached the target is ${F.pct2(M.d.target)} with a margin of ±${M.d.targetMoe.toFixed(2)} points, and the exact share is ${F.pct(M.d.exact.target, 4)}; over the same nights ${F.pct2(M.d.bust)} lost the bankroll, against an exact ${F.pct(M.d.exact.bust, 4)}, and the average night was ${F.result(M.d.mean)}, against an exact ${F.result(M.d.exact.mean, 4)}.`)}
        ${p(`A 95% margin is built to miss about one time in twenty, and that can be counted here because the exact figures are known. The ${ch.exact.settingsChecked} results with exact figures give ${ch.margins.outcome.compared} simulated shares to compare: reached the target and lost the bankroll for each, leaving out the ${ch.margins.outcome.fixed} that are fixed at nothing or everything. Some of those are fixed by definition, such as reaching a target on a night that has none; the others have a true chance below one in a billion, so a record of this size cannot test them. Of those ${ch.margins.outcome.compared} simulated shares, ${ch.margins.outcome.outside} sit more than 1.96 standard errors from the exact figure. Of the ${ch.margins.price.compared} simulated prices, ${ch.margins.price.outside} sit more than 1.96 standard errors from the house edge. One in twenty would be ${Math.round(ch.margins.outcome.compared / 20)} and ${Math.round(ch.margins.price.compared / 20)}. So a figure just outside its margin is expected now and then, and is not a fault.`)}
        ${figure({
          caption: `**How far the simulated shares sit from the exact ones.** Each column counts comparisons by their distance from the exact figure. The dashed lines are the 95% margin.`,
          chart: C.spreadOfZ(ch.margins.outcome, { noun: "comparisons of a simulated share with its exact figure" }),
          src: `${ch.margins.outcome.compared} comparisons: the simulated reached-the-target and lost-the-bankroll shares of the ${ch.exact.settingsChecked} results that have an exact figure, leaving out ${ch.margins.outcome.fixed} shares that are fixed. Simulated record: ${F.int(perSetting)} nights per result, ${ranLine}. Largest gap in any comparison, including the average result: ${ch.exact.worstAbsZ.toFixed(2)} standard errors.`,
          tableHtml: table(["Distance, in standard errors", "Comparisons"], zTable(ch.margins.outcome)),
        })}
        <h2 id="limits">What is left out</h2>
        <ul>
          <li>It is a fair wheel, not a casino's. Every pocket is equally likely on every spin.</li>
          <li>One bet type per night. The James Bond spread and other mixed layouts are not Lab systems, and neither are custom plans.</li>
          <li>French means la partage on even-money bets. En prison is not simulated.</li>
          <li>The unit is ${F.gbp(base.unit)} in every setting of this version. Table minimums and chip sizes are not modelled.</li>
          <li>People do not behave like rules. A simulated night never tires, never changes its plan and never plays on past its target.</li>
          <li>Each random number has 32 bits, so on a 37-pocket wheel some pockets are favoured over others by less than one part in a hundred million.</li>
          <li>${ch.exact.settingsTooLarge} of the ${tot.settingsPrinted} results rest on the simulation and the house-edge check alone.</li>
        </ul>
        <h2 id="kept">How the record is kept</h2>
        ${p(`A run plays every system on every setting. Runs are stored once and never repeated, replaced or deleted; the record is the runs added together. A result is printed only when its setting has at least ${F.int(L.threshold)} simulated nights, which keeps the 95% margin on any share at about a tenth of a point or less.`)}
        ${p(`A system gets its own page only when all 25 of its settings have reached that number, every one of them passes the house-edge check and agrees with its exact figure where one exists, and its page has notes written for that system alone. The date at the top of each page is the date of the newest run in the record, and it changes only when the figures do.`)}
        ${table(["Run", "Date", "Nights per setting", "Nights in the run"], L.batches.map((b) => [esc(b.id), prettyDate(b.ranOn), F.int(b.sessionsPerSetting), F.int(b.sessions)]))}
        ${p(`**Versions.** This is version ${L.gridVersion} of the settings, first run on ${prettyDate(L.firstRun)}. A change to the settings or to the app's rules would start a new version with its own first run, and this one would stay as it is, dated.`)}
        <h2 id="download">The download</h2>
        ${p(`[The CSV file](${CSV_URL}) has one row per system and setting, ${F.int(tot.settingsPrinted)} rows. Its columns are:`)}
        ${table(["Column", "Meaning"], csvCols.map(([k, v]) => [`<code>${k.replace(/_/g, "_<wbr>")}</code>`, esc(v)]), "lab-rules")}
        <h2 id="errors">Reporting an error</h2>
        ${p(`If a figure looks wrong, or a rebuild does not match the test vector, write to us through the [support page](/support.html). A confirmed error is corrected in the record and noted on this page.`)}
        ${sourcesBlock([
          { title: "xoshiro128** reference code, by David Blackman and Sebastiano Vigna (public domain)", url: "https://prng.di.unimi.it/xoshiro128starstar.c" },
          PAPER,
          { title: "The Systems Lab in the Spingala app", url: guideUrl("systems-lab") },
          { title: "GambleAware, safer gambling information", url: "https://www.begambleaware.org" },
        ])}`;
    const trail = [{ name: "Spingala", url: "/" }, { name: "Lab results", url: "/lab/" }, { name: "Method", url: "/lab/method/" }];
    const jsonld = [
      { "@context": "https://schema.org", "@type": "Article", headline: title, description, datePublished: firstLive, dateModified: modified, mainEntityOfPage: `${SITE}/lab/method/`, inLanguage: "en-GB", image: shareCard, author: AUTHOR, publisher: ORG, isBasedOn: { "@id": DATASET_ID } },
      crumbsLd(trail),
    ];
    return page({ slug: "method", url: "/lab/method/", title, description, social, h1, trail, body, side: sideRecord("method"), jsonld, kind: "method" });
  }

  // The six bands the method page talks about, counted in the export from the unrounded distances.
  function zTable(m) {
    const names = ["below \u22121.96 (outside the margin)", "\u22121.96 to \u22121", "\u22121 to 0", "0 to +1", "+1 to +1.96", "above +1.96 (outside the margin)"];
    if (m.bands.length !== names.length || m.bands.reduce((a, n) => a + n, 0) !== m.compared) throw new Error("lab: the bands of the margin table do not add up");
    if (m.bands[0] + m.bands[5] !== m.outside) throw new Error(`lab: margin table shows ${m.bands[0] + m.bands[5]} outside, the export says ${m.outside}`);
    return names.map((name, i) => [name, String(m.bands[i])]);
  }

  /* ============================================================================================
     The CSV download, made from the same export as the pages
  ============================================================================================ */
  function csvColumns() {
    return [
      ["system", "The betting system"], ["wheel", "european, american or french (la partage)"], ["bet", "even (red), dozen, corner, split or straight (single number)"],
      ["bankroll", "Starting bankroll in pounds"], ["unit", "One unit in pounds"], ["table_max", "Table maximum in pounds"], ["max_spins", "Spins allowed"], ["target", "Profit target in pounds, 0 for none"],
      ["simulated_nights", "Simulated nights behind the row"],
      ["sim_reached_target_pct", "Simulated share that reached the target"], ["sim_reached_margin_95", "Its 95% margin, in percentage points"],
      ["sim_lost_bankroll_pct", "Simulated share that lost the whole bankroll"], ["sim_lost_margin_95", "Its 95% margin, in percentage points"],
      ["sim_still_playing_pct", "Simulated share still playing at the last spin"],
      ["sim_mean_result", "Simulated average result of a night, in pounds"], ["sim_mean_margin_95", "Its 95% margin, in pounds"], ["sim_median_result", "Simulated middle night, in pounds"],
      ["sim_avg_spins", "Simulated average spins played"], ["sim_avg_staked", "Simulated average total staked, in pounds"],
      ["sim_lost_per_100_staked", "Simulated pounds lost per £100 staked"], ["sim_lost_per_100_margin_95", "Its 95% margin, in pounds"], ["house_edge_per_100", "The wheel's house edge on the bet, per £100 staked"],
      ["checked_exactly", "yes if the row has exact figures, no if it is simulation only"],
      ["exact_reached_target_pct", "Exact share that reaches the target"], ["exact_lost_bankroll_pct", "Exact share that loses the whole bankroll"], ["exact_still_playing_pct", "Exact share still playing at the last spin"], ["exact_mean_result", "Exact average result of a night, in pounds"],
      ["first_run", "Date of the first run in the record"], ["last_run", "Date of the newest run in the record"],
    ];
  }
  function csvFile() {
    const rows = [csvColumns().map((c) => c[0]).join(",")];
    for (const id of Object.keys(L.systems)) for (const s of L.settings) {
      const f = L.systems[id].settings[s.key]; if (!f) continue;
      const e = f.exact;
      rows.push([id, s.wheel, s.bet, s.bankroll, s.unit, s.tableMax, s.spins, s.target, f.sessions, f.target, f.targetMoe, f.bust, f.bustMoe, f.stillPlaying, f.mean, f.meanMoe, f.median, f.avgSpins, f.avgStaked, f.lostPer100, f.lostPer100Moe, f.edgePer100, e ? "yes" : "no", e ? e.target : "", e ? e.bust : "", e ? e.stillPlaying : "", e ? e.mean : "", L.firstRun, L.lastRun].join(","));
    }
    if (rows.length - 1 !== L.totals.settingsPrinted) throw new Error("lab: CSV row count does not match the export");
    return rows.join("\n") + "\n";
  }

  // ---- build everything. Held pages are rendered and linted too, so they are ready, but not written.
  const hub = hubPage(), method = methodPage();
  const systems = released.map(systemPage);
  const heldPages = held.map(systemPage);
  const pages = [hub, ...systems, method];
  const files = pages.map((pg) => ({ rel: pg.rel, content: pg.html })).concat([{ rel: CSV_URL.replace(/^\//, ""), content: csvFile() }]);
  return {
    files, pages, heldPages, warnings,
    known: pages.map((pg) => pg.url).concat([CSV_URL]),
    sitemap: [{ loc: `${SITE}/lab/`, lastmod, priority: "0.8" }, ...systems.map((pg) => ({ loc: `${SITE}${pg.url}`, lastmod, priority: "0.7" })), { loc: `${SITE}/lab/method/`, lastmod, priority: "0.5" }],
    llms: ["", "## Lab results", ...pages.map((pg) => `- [${pg.title}](${SITE}${pg.url}): ${pg.description}`), `- [Lab results download (CSV)](${SITE}${CSV_URL}): one row per system and setting, ${F.int(L.totals.settingsPrinted)} rows, simulated and exact figures side by side`],
    summary: `lab: hub, method, ${systems.length} system pages (${released.join(", ")}), ${heldPages.length} held (${held.join(", ")}), CSV ${F.int(L.totals.settingsPrinted)} rows, record ${L.fingerprint}`,
  };
}

module.exports = { buildLab };
