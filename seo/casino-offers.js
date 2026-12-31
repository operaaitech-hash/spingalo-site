// The casino offers section: /casino-offers/ (compare), /casino-offers/no-wagering/, /casino-offers/bonus-calculator/,
// /casino-offers/how-we-check/ and the CSV. Every offer comes from seo/data/casino-offers.json, which the daily job
// writes after finding the exact wording on the casino's own page. Never type an offer into this file.
// Website only: the app never links here. Key terms, 18+ and the licence stay on every offer.
const fs = require("fs");
const path = require("path");

function buildOffers({ ROOT, SITE, CFG, esc, shell, nextStep, prettyDate, ctaBlock }) {
  const D = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "casino-offers.json"), "utf8"));
  const O = D.offers, day = prettyDate(D.checked);
  const PUBLISHED = "2026-12-31"; // the day the section first went live: never change it
  const card = `${SITE}/assets/og-casino-offers-v1.jpg`;
  const money = (n) => (n == null ? "" : Number.isInteger(n) ? `£${n.toLocaleString("en-GB")}` : `£${n.toFixed(2)}`);
  const shortDate = (d) => new Date(d.slice(0, 10) + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", ...(d.slice(0, 4) === D.checked.slice(0, 4) || new Date(d.slice(0, 10)) - new Date(D.checked) < 200 * 864e5 ? {} : { year: "numeric" }) });
  const spins = O.filter((o) => o.kind === "spins"), live = O.filter((o) => o.kind === "live"), match = O.filter((o) => o.kind === "match");
  const byPer10 = (a, b) => (b.per10 || 0) - (a.per10 || 0) || (b.cash === true) - (a.cash === true) || (b.value || 0) - (a.value || 0) || (a.upTo ? 1 : 0) - (b.upTo ? 1 : 0) || a.casino.localeCompare(b.casino);
  const ranked = [...spins].sort(byPer10);
  const cash = ranked.filter((o) => o.cash === true);
  const casinos = new Set(O.map((o) => o.casino)).size;
  const totalSpins = spins.reduce((a, o) => a + o.spins, 0);
  const top = ranked[0], topCash = cash[0], tenner = O.filter((o) => o.play && o.play <= 10).length;
  if (!top || !topCash || !cash.length) throw new Error("casino offers: not enough offers to build the pages");
  const headline = (o) => (o.kind === "spins" ? `${o.upTo ? "Up to " : ""}${o.spins} free spins` : o.kind === "live" ? `${money(o.bonus)} live casino bonus` : `${o.match}% match up to ${money(o.bonus)}`);
  const winnings = (o) => (o.cash === true ? (o.cap ? `Cash, up to ${money(o.cap)}` : "Paid as cash") : o.cash === false ? `Play through ${o.wager}x` : "See casino's terms");
  const playLine = (o) => (o.play ? `${o.playWord || "Play"} ${money(o.play)}` : "First deposit");
  const ends = (o) => (o.ends ? `Ends ${shortDate(o.ends)}${o.ends.includes("T11:59") ? ", 11:59am" : ""}` : "");

  const row = (o) => `<li class="co-row" id="${o.id}" data-kind="${o.kind}" data-cash="${o.cash === true ? 1 : 0}" data-play="${o.play || 0}" data-value="${o.value || 0}" data-per="${o.per10 || 0}" data-free="${o.noDeposit ? 1 : 0}"${o.ends ? ` data-ends="${o.ends}"` : ""}>
  <div class="co-main">
    <div class="co-name"><h3>${esc(o.casino)}</h3><p>${esc(headline(o))}${o.game ? ` <span>${o.kind === "live" ? "for" : "on"} ${esc(o.game[0].toLowerCase() === o.game[0] ? o.game : o.kind === "live" ? o.game[0].toLowerCase() + o.game.slice(1) : o.game)}</span>` : ""}</p></div>
    <dl class="co-nums">
      <div class="co-val"><dt>${o.kind === "spins" ? "Spins worth" : "Bonus"}${o.upTo ? " up to" : ""}</dt><dd${o.value ? "" : ' class="co-na"'}>${o.value ? money(o.value) : "Not shown"}</dd></div>
      <div><dt>To get it</dt><dd>${esc(playLine(o))}</dd></div>
      <div><dt>Winnings</dt><dd${o.cash === true ? ' class="co-cash"' : ""}>${esc(winnings(o))}</dd></div>
    </dl>
    <div class="co-go"><a class="cta-btn" href="${o.url.replace(/&/g, "&amp;")}" target="_blank" rel="nofollow noopener" aria-label="See the ${esc(o.casino)} offer on its own site">See offer</a>${o.value ? `<a class="co-calc" href="/casino-offers/bonus-calculator/?offer=${o.id}">Work it out</a>` : ""}</div>
  </div>
  <p class="co-terms">${o.noDeposit ? `<b>${o.noDeposit} spins with no deposit.</b> ` : ""}${o.code ? `<b>Code ${esc(o.code)}.</b> ` : ""}${esc(o.terms)} ${esc(o.use)}.${o.ends ? ` <b>${ends(o)}.</b>` : ""} 18+. Full terms on the casino's site. Licence ${esc(o.licence.account)}, ${esc(o.licence.holder)}.</p>
</li>`;

  const crumbs = (trail) => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: SITE + t.url })) });
  const faqLd = (faq) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
  const faqHtml = (faq) => `<h2 id="faq">Good to know</h2>\n<div class="faq-list">${faq.map((f, i) => `<details${i === 0 ? " open" : ""}><summary><span>${String(i + 1).padStart(2, "0")}</span>${esc(f.q)}<i>+</i></summary><p>${esc(f.a)}</p></details>`).join("")}</div>`;
  const ORG = { "@type": "Organization", "@id": `${SITE}/#organization`, name: "Spingala", url: `${SITE}/` };
  const listLd = (url, title, description, list) => ({ "@context": "https://schema.org", "@type": "CollectionPage", name: title, description, url: SITE + url, inLanguage: "en-GB", datePublished: PUBLISHED, dateModified: D.checked, publisher: ORG, mainEntity: { "@type": "ItemList", numberOfItems: list.length, itemListElement: list.map((o, i) => ({ "@type": "ListItem", position: i + 1, name: `${o.casino}: ${headline(o)}`, url: `${SITE}${url}#${o.id}` })) } });
  const HUB = { name: "Casino offers", url: "/casino-offers/" }, HOME = { name: "Spingala", url: "/" };
  const page = ({ url, trail, label, h1, lede, main, title, description, jsonld, cls = "" }) => {
    if (description.length > 160) throw new Error(`casino offers: description of ${url} is ${description.length} characters`);
    const html = shell({ title, description, canonical: SITE + url, ogImage: card, jsonld: [...jsonld, crumbs(trail)], body: `
<article class="article co ${cls}">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb">${trail.map((t, i) => (i < trail.length - 1 ? `<a href="${t.url}">${esc(t.name)}</a><span>/</span>` : `<span>${esc(t.name)}</span>`)).join("")}</nav>
    <header class="article-head co-head">
      <p class="label">${label}</p>
      <h1>${h1}</h1>
      <p class="co-lede">${lede}</p>
    </header>
    <div class="article-body co-body">
${main}
    </div>
  </div>
</article>` });
    if (html.includes("—")) throw new Error(`casino offers: em dash on ${url}`);
    return { url, rel: url.slice(1) + "index.html", title, description, html };
  };
  const appLine = (slug) => nextStep(slug).replace(/<p>[\s\S]*?<\/p>/, "<p>Warm up first. Spingala is a free roulette table in your pocket, with play money and a coach.</p>");
  const smart = `<h2 id="play-sharp">Play it sharp</h2>
      <div class="co-tips">
        <div><b>Go for cash winnings</b><p>${cash.length} of today's ${spins.length} free spins offers pay winnings straight out as cash. What you win is yours to keep or play.</p></div>
        <div><b>Pick your number first</b><p>Decide the night's budget before you log in, like the price of a ticket. Set it as a deposit limit and enjoy the show.</p></div>
        <div><b>Beat the clock</b><p>Spins run out, some in 48 hours. Claim them on an evening when you have time to play them.</p></div>
        <div><b>Choose the better wheel</b><p>On roulette, a single-zero wheel returns 97.3% on average against 94.7% with two zeros. Same game, better price.</p></div>
        <div><b>Bank a win</b><p>Pick a cash-out point while you're level. Hitting it and walking away is the best feeling in the building.</p></div>
        <div><b>Take one at a time</b><p>Finish one offer before you open the next. You'll keep track of the terms and get full use of each.</p></div>
      </div>`;

  /* ---------- /casino-offers/ ---------- */
  const spot = live[0];
  const answer = `Checked ${day}: <strong>${O.length} welcome offers from ${casinos} licensed UK casinos</strong>, compared in pounds. The biggest for your money is ${esc(top.casino)}, ${headline(top).toLowerCase()} worth ${money(top.value)} when you play ${money(top.play)}. The biggest that pays winnings as cash is ${esc(topCash.casino)}, ${topCash.spins} spins worth ${money(topCash.value)}.`;
  const hubFaq = [
    { q: "What is the best casino offer in the UK right now?", a: `On ${day}, ${top.casino} gives the most spin value for each pound played: ${headline(top).toLowerCase()} at 10p, worth ${money(top.value)}, when you deposit and play ${money(top.play)}. If you want winnings paid as cash with no wagering, ${topCash.casino} leads with ${topCash.spins} spins worth ${money(topCash.value)}${topCash.noDeposit ? `, ${topCash.noDeposit} of them with no deposit` : ""}.` },
    { q: "How do you work out what an offer is worth?", a: "Free spins are worth the number of spins times the value of each one, so 200 spins at 10p are £20 of play. We then set that beside what you have to deposit or play to get it. The bonus calculator goes further and works out the average result after any wagering." },
    ...(spot ? [{ q: "Are there any offers for live roulette?", a: `Yes. ${spot.casino} has a ${money(spot.bonus)} live casino bonus for new customers who deposit and stake ${money(spot.play)} on its live games, and live roulette counts. Winnings from the bonus are paid as cash.` }] : []),
    { q: "Are these casinos licensed?", a: "Every casino here has an active online casino licence from the Gambling Commission. We check each web address against the Commission's public register every day, and the licence number is shown with the offer." },
    { q: "How often are the offers updated?", a: "Every day. We look for each offer's exact wording on the casino's own page. If the wording changes or the offer ends, it comes off this list until it has been read again." },
    { q: "Does Spingala get paid for these offers?", a: "No. No casino pays to be here and the order is set by value alone. If that ever changes, this page will say so." },
    { q: "Who can claim them?", a: "New customers aged 18 or over, usually one per person or household. Some offers cover Great Britain only, and some leave out certain ways to pay. The casino's own terms always have the final word." },
  ];
  const hub = page({
    url: HUB.url, trail: [HOME, HUB], label: "Casino offers", h1: "Today's UK casino offers, <em>side by side</em>", lede: answer,
    title: "UK Casino Offers Compared Today: Free Spins and Bonuses · Spingala",
    description: `${O.length} welcome offers from ${casinos} licensed UK casinos, compared in pounds and checked daily. Free spins, no-wagering offers and live roulette bonuses. 18+.`,
    main: `<div class="co-stats">
        <div><b>${totalSpins.toLocaleString("en-GB")}</b><span>free spins on offer</span></div>
        <div><b>${cash.length + live.filter((o) => o.cash).length}</b><span>offers that pay winnings as cash</span></div>
        <div><b>${tenner}</b><span>offers from £10 or less</span></div>
        <div><b>${money(top.per10)}</b><span>most spin value for £10 played</span></div>
      </div>
      ${spot ? `<section class="co-spot"><div><p class="label">For roulette players</p><h2>${money(spot.bonus)} to play on live roulette</h2><p>Stake ${money(spot.play)} on the live tables at ${esc(spot.casino)} and get a ${money(spot.bonus)} live bonus. Live roulette counts, and winnings are paid as cash. New customers, 18+, within 30 days of joining.</p></div><div class="co-go"><a class="cta-btn" href="${spot.url}" target="_blank" rel="nofollow noopener">See offer</a><a class="co-calc" href="#${spot.id}">Key terms</a></div></section>` : ""}
      <h2 id="offers">Compare the offers</h2>
      <div class="co-tools" id="tools" hidden>
        <div class="co-chips" role="group" aria-label="Show">
          <button type="button" data-f="all" aria-pressed="true">All offers</button><button type="button" data-f="cash" aria-pressed="false">Winnings as cash</button><button type="button" data-f="ten" aria-pressed="false">£10 or less</button><button type="button" data-f="free" aria-pressed="false">No deposit spins</button><button type="button" data-f="live" aria-pressed="false">Live roulette</button><button type="button" data-f="match" aria-pressed="false">Matched bonus</button>
        </div>
        <label>Sort by <select id="sort"><option value="per">Value for each £10 played</option><option value="value">Biggest value</option><option value="play">Lowest spend</option></select></label>
      </div>
      <p class="co-count" id="count" aria-live="polite">${O.length} offers, best value for each £10 played first.</p>
      <ul class="co-list" id="list" data-checked="${D.checked}" data-day="${day}">
${[...ranked, ...live, ...match].sort(byPer10).map(row).join("\n")}
      </ul>
      <p class="co-note">New customers, 18+. Offers belong to the casinos and can change at any time, so check the terms on their site before you join. "Spins worth" is the number of spins times the value of each, and winnings vary. No casino pays to be listed. <a href="/casino-offers/how-we-check/">How we check</a>. <a href="/casino-offers/data.csv">Download the list</a>.</p>
      <div class="co-pair"><a class="index-card" href="/casino-offers/bonus-calculator/"><p class="label">Tool</p><h3>Casino bonus calculator</h3><p>Pick any offer here and see what it's worth on average, how far it goes and what it takes to clear it.</p></a><a class="index-card" href="/casino-offers/no-wagering/"><p class="label">List</p><h3>Free spins with no wagering</h3><p>The ${cash.length} offers where what you win is paid straight out as cash.</p></a></div>
      ${appLine("casino-offers")}
      ${smart}
      ${faqHtml(hubFaq)}
      <script>${CLIENT}</script>`,
    jsonld: [listLd(HUB.url, "UK casino offers compared", `Welcome offers from licensed UK casinos, checked ${day}.`, [...ranked, ...live, ...match].sort(byPer10)), faqLd(hubFaq)],
  });

  /* ---------- /casino-offers/no-wagering/ ---------- */
  const nwFaq = [
    { q: "What does no wagering mean?", a: "What you win from the spins is paid as cash. You can withdraw it or keep playing with it, without having to bet it a set number of times first." },
    { q: "Which UK casino has the most free spins with no wagering?", a: `On ${day} it is ${topCash.casino}, with ${topCash.spins} spins worth ${money(topCash.value)}${topCash.noDeposit ? `. ${topCash.noDeposit} of them need no deposit` : ""}.` },
    { q: "Are there free spins with no deposit?", a: O.some((o) => o.noDeposit) ? O.filter((o) => o.noDeposit).map((o) => `${o.casino} gives new customers ${o.noDeposit} spins with no deposit, once you opt in.`).join(" ") : "None of the offers on today's list come without a deposit. We check every day." },
    { q: "Is there a limit on what I can win?", a: `Most of these offers show no top limit. ${cash.filter((o) => o.cap).map((o) => `${o.casino} pays up to ${money(o.cap)}.`).join(" ")} The casino's full terms have the final word.` },
  ];
  const NW = { name: "No wagering", url: "/casino-offers/no-wagering/" };
  const nw = page({
    url: NW.url, trail: [HOME, HUB, NW], label: "Casino offers", h1: "Free spins with <em>no wagering</em>",
    lede: `Win it, keep it. On ${day}, <strong>${cash.length} licensed UK casinos</strong> pay the winnings from their welcome spins straight out as cash. ${esc(topCash.casino)} has the most: ${topCash.spins} spins worth ${money(topCash.value)}${topCash.noDeposit ? `, ${topCash.noDeposit} of them with no deposit` : ""}.`,
    title: "Free Spins No Wagering UK: Today's Offers Compared · Spingala",
    description: `${cash.length} licensed UK casinos that pay free spins winnings as cash, with no wagering. Compared in pounds and checked every day. New customers, 18+.`,
    main: `<ul class="co-list" id="list" data-checked="${D.checked}" data-day="${day}">
${cash.map(row).join("\n")}
      </ul>
      <p class="co-note">New customers, 18+. Winnings vary. An offer is listed here only when the casino's own page or terms say winnings are cash or carry no wagering. Checked ${day}. <a href="/casino-offers/">All offers</a>. <a href="/casino-offers/how-we-check/">How we check</a>.</p>
      ${appLine("no-wagering")}
      ${smart}
      ${faqHtml(nwFaq)}
      <script>${CLIENT}</script>`,
    jsonld: [listLd(NW.url, "Free spins with no wagering", `Free spins offers that pay winnings as cash, checked ${day}.`, cash), faqLd(nwFaq)],
  });

  /* ---------- /casino-offers/bonus-calculator/ ---------- */
  const presets = Object.fromEntries(O.filter((o) => o.value).map((o) => [o.id, { n: `${o.casino}: ${headline(o)}`, k: o.kind === "spins" ? "spins" : "match", s: o.spins || 0, e: o.each || 0, b: o.bonus || 0, w: o.cash === false ? o.wager : 0, c: o.cap || 0, q: o.cash === null }]));
  const calcFaq = [
    { q: "How does the casino bonus calculator work?", a: "It takes what the bonus gives you, multiplies it by any wagering to find how much you have to play through, and takes off what that play costs on average at the game's return. What is left is the bonus's average value." },
    { q: "What does 10x wagering mean in pounds?", a: "If you win £20 from your spins and the wagering is 10x, you place £200 of bets before that money becomes cash. Bets are made with money you keep recycling, so you don't need £200 to do it. 10x is the most a UK-licensed casino can ask for." },
    { q: "Is a bonus with no wagering better?", a: "Pound for pound, yes: everything you win is already cash. A larger bonus with wagering can still come out ahead, which is what the calculator is for." },
    { q: "Does roulette count towards wagering?", a: "It depends on the casino. Many count slots in full and roulette in part or not at all. Set 'How much it counts' to the figure in the casino's terms to see the difference." },
    { q: "Will I get exactly this amount?", a: "No. It is the average over many players. Any one session can finish well above it or below it, and that's the fun of it." },
  ];
  const CALC = { name: "Bonus calculator", url: "/casino-offers/bonus-calculator/" };
  const calc = page({
    url: CALC.url, trail: [HOME, HUB, CALC], label: "Casino offers", h1: "Casino bonus <em>calculator</em>",
    lede: `See what a bonus is really worth before you claim it. Pick one of today's offers or type in your own, and get its average value, how much play it buys and how many rounds it takes to clear.`,
    title: "Casino Bonus Calculator: What Is Your Offer Worth? · Spingala",
    description: "Free casino bonus calculator. Pick a live UK offer or enter your own to see its average value, the play-through in pounds and the rounds to clear it. 18+.",
    main: `<form class="co-calcbox" id="calc" onsubmit="return false">
        <div class="co-in">
          <label class="wide">Offer<select id="c-offer"><option value="">Type in my own</option>${[...ranked, ...live, ...match].filter((o) => o.value).sort((a, b) => a.casino.localeCompare(b.casino)).map((o) => `<option value="${o.id}">${esc(presets[o.id].n)}</option>`).join("")}</select></label>
          <div class="co-chips wide" role="group" aria-label="Type of offer"><button type="button" data-k="spins" aria-pressed="true">Free spins</button><button type="button" data-k="match" aria-pressed="false">Bonus money</button></div>
          <label data-for="spins">Number of spins<input id="c-spins" type="number" inputmode="numeric" min="1" max="5000" value="200" /></label>
          <label data-for="spins">Value of each, £<input id="c-each" type="number" inputmode="decimal" min="0.01" max="50" step="0.01" value="0.10" /></label>
          <label data-for="match" hidden>Bonus, £<input id="c-bonus" type="number" inputmode="decimal" min="1" max="10000" value="50" /></label>
          <label>Wagering<select id="c-wager"><option value="0">None, paid as cash</option>${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `<option value="${n}"${n === 10 ? " selected" : ""}>${n}x</option>`).join("")}</select></label>
          <label class="co-game">Game you'll clear it on<select id="c-game"><option value="96">Slot, 96% return</option><option value="97.3">Roulette, single zero</option><option value="98.65">French roulette, even bets</option><option value="99.5">Blackjack, played well</option></select></label>
          <label>How much it counts<select id="c-counts"><option value="100">In full, 100%</option><option value="50">Half, 50%</option><option value="20">20%</option><option value="10">10%</option></select></label>
          <label>Your stake a round, £<input id="c-stake" type="number" inputmode="decimal" min="0.1" max="500" step="0.1" value="0.20" /></label>
        </div>
        <div class="co-out" aria-live="polite">
          <p class="label">Average value</p>
          <p class="co-big" id="o-value">£11.52</p>
          <div class="co-meter" aria-hidden="true"><i id="o-bar" style="width:58%"></i></div>
          <dl>
            <div><dt id="o-facel">Spins worth</dt><dd id="o-face">£20</dd></div>
            <div><dt id="o-startl">Average winnings</dt><dd id="o-start">£19.20</dd></div>
            <div><dt>To play through</dt><dd id="o-clear">£192</dd></div>
            <div><dt>Rounds at your stake</dt><dd id="o-rounds">960</dd></div>
          </dl>
          <p class="co-say" id="o-say">Worth £11.52 on average once it's cleared.</p>
        </div>
      </form>
      <noscript><p>The calculator needs JavaScript. The sums it does are set out below.</p></noscript>
      <h2 id="how">How it adds up</h2>
      <p>Take 200 spins at 10p with 10x wagering. The spins are worth £20. On a slot that returns 96%, they win £19.20 on average. Playing that through 10 times means £192 of bets, which costs £7.68 on average at the same return. That leaves <strong>£11.52</strong>. With no wagering, you keep the full £19.20.</p>
      <p>Slots differ. We use 96% as an example return, and you'll find a game's real figure in its help screen. Single-zero roulette returns 97.3% on every bet. French roulette with La Partage returns 98.65% on even bets.</p>
      ${appLine("bonus-calculator")}
      <div class="co-pair"><a class="index-card" href="/casino-offers/"><p class="label">List</p><h3>Today's UK casino offers</h3><p>${O.length} welcome offers from ${casinos} licensed casinos, compared in pounds.</p></a><a class="index-card" href="/casino-offers/no-wagering/"><p class="label">List</p><h3>Free spins with no wagering</h3><p>The ${cash.length} offers that pay winnings as cash.</p></a></div>
      ${faqHtml(calcFaq)}
      <script src="/casino-offers/calc.js"></script>
      <script>var P=${JSON.stringify(presets)};${CALC_CLIENT}</script>`,
    jsonld: [{ "@context": "https://schema.org", "@type": "WebApplication", name: "Casino bonus calculator", url: SITE + CALC.url, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", isAccessibleForFree: true, inLanguage: "en-GB", offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" }, publisher: ORG }, faqLd(calcFaq)],
  });

  /* ---------- /casino-offers/how-we-check/ ---------- */
  const HOW = { name: "How we check", url: "/casino-offers/how-we-check/" };
  const how = page({
    url: HOW.url, trail: [HOME, HUB, HOW], label: "Casino offers", h1: "How we <em>check</em> every offer",
    lede: `Every offer is matched word for word against the casino's own page each day, and every casino against the Gambling Commission's register. The list was last checked on ${day}.`,
    title: "How We Check UK Casino Offers Every Day · Spingala",
    description: "How Spingala checks casino offers: the casino's own wording and its Gambling Commission licence, every day. How value is worked out and how offers are ranked.",
    main: `<h2>What has to be true for an offer to appear</h2>
      <ul>
        <li><strong>The casino is licensed.</strong> Its web address is on the <a href="https://www.gamblingcommission.gov.uk/public-register/businesses/download" rel="noopener">Gambling Commission's register</a>, under a company with an active online casino licence.</li>
        <li><strong>The wording is there today.</strong> We record the exact words on the casino's own page and look for them again every day. If they change, the offer comes off until it has been read again.</li>
        <li><strong>It hasn't ended.</strong> Offers with an end date drop off by themselves.</li>
      </ul>
      <h2>How value is worked out</h2>
      <p>Free spins are worth the number of spins times the value of each. 250 spins at 10p is £25 of play. To compare offers of different sizes we divide that by what you deposit or play to get it, and show it for each £10. When a casino doesn't print the value of a spin, we leave the figure out.</p>
      <p>That is the value of the play you're given. What you win from it varies. The <a href="/casino-offers/bonus-calculator/">bonus calculator</a> gives the average after any wagering.</p>
      <h2>How offers are ranked</h2>
      <p>By value for each £10 played, highest first. Ties go to offers that pay winnings as cash. No casino pays to be listed or to move up. If we ever earn from a link, we'll say so beside it.</p>
      <h2>What isn't on the list</h2>
      <p>This is a list of offers we can check, so it isn't every casino in the country. Some sites don't let automated readers in, and we leave those out. Sports betting offers and deals for existing customers aren't covered.</p>
      <p>Spotted something out of date? Tell us through the <a href="/support.html">support page</a> and we'll put it right.</p>
      <h2>Take the list with you</h2>
      <p><a href="/casino-offers/data.csv">Download today's offers as a CSV file</a>. You're welcome to quote it with a link to this page.</p>`,
    jsonld: [{ "@context": "https://schema.org", "@type": "Article", headline: "How we check every offer", description: "How the casino offers list is checked and ranked.", datePublished: PUBLISHED, dateModified: PUBLISHED, mainEntityOfPage: SITE + HOW.url, inLanguage: "en-GB", image: card, author: { "@type": "Person", name: CFG.author.name, url: `${SITE}/about/${CFG.author.slug}/` }, publisher: ORG }],
  });

  const q = (v) => (v == null ? "" : /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
  const csv = [["casino", "offer", "type", "free_spins", "value_per_spin_gbp", "total_value_gbp", "deposit_or_play_gbp", "value_per_10_gbp", "winnings_paid_as_cash", "wagering", "winnings_cap_gbp", "code", "ends", "licence_account", "licence_holder", "last_confirmed", "source"]]
    .concat([...ranked, ...live, ...match].map((o) => [o.casino, headline(o), o.kind, o.spins, o.each, o.value, o.play, o.per10, o.cash === null ? "not stated" : o.cash ? "yes" : "no", o.wager || (o.cash ? 0 : ""), o.cap, o.code, o.ends && o.ends.slice(0, 10), o.licence.account, o.licence.holder, o.confirmed, o.url]))
    .map((r) => r.map(q).join(",")).join("\n") + "\n";
  const pages = [hub, nw, calc, how];
  return {
    known: pages.map((p) => p.url).concat("/casino-offers/data.csv"),
    files: pages.map((p) => ({ rel: p.rel, content: p.html })).concat([{ rel: "casino-offers/data.csv", content: csv }, { rel: "casino-offers/calc.js", content: fs.readFileSync(path.join(__dirname, "casino-calc.js"), "utf8") }]),
    sitemap: [[hub, D.checked, "0.9"], [nw, D.checked, "0.8"], [calc, D.checked, "0.8"], [how, PUBLISHED, "0.4"]].map(([p, lastmod, priority]) => ({ loc: SITE + p.url, lastmod, priority })),
    llms: ["", "## Casino offers", ...pages.map((p) => `- [${p.title.replace(/ · Spingala$/, "")}](${SITE}${p.url}): ${p.description}`), `- [Offers as CSV](${SITE}/casino-offers/data.csv): one row per offer, with the casino's licence and the date it was last confirmed`],
    summary: `casino offers: ${O.length} offers from ${casinos} casinos, ${cash.length} paying cash, checked ${D.checked}`,
  };
}

// Filters, sorting, hiding anything whose end time has passed since the page was built, and saying so plainly if the list
// itself was last checked more than two full days ago.
const CLIENT = `(function(){var l=document.getElementById('list'),t=document.getElementById('tools'),c=document.getElementById('count');if(!l)return;
var r=[].slice.call(l.children),now=new Date();r=r.filter(function(x){var e=x.dataset.ends;if(e&&new Date(e.length>10?e+':59':e+'T23:59:59')<now){x.remove();return false}return true});
var k=l.dataset.checked;if(k&&now-new Date(k+'T00:00:00')>3*864e5){var h=document.querySelector('h1'),b=document.createElement('p');h.innerHTML=h.innerHTML.replace("Today's UK","UK");b.className='notice';b.id='stale';b.textContent='Last checked on '+l.dataset.day+'. Offers move quickly, so check the casino page for the latest.';l.parentNode.insertBefore(b,l)}
if(!t)return;t.hidden=false;var f='all',s=document.getElementById('sort'),words={per:'best value for each £10 played first',value:'biggest value first',play:'lowest spend first'};
var ok={all:function(){return 1},cash:function(d){return d.cash==='1'},ten:function(d){return +d.play>0&&+d.play<=10},free:function(d){return d.free==='1'},live:function(d){return d.kind==='live'},match:function(d){return d.kind==='match'}};
function go(){var n=0;r.slice().sort(function(a,b){var x=a.dataset,y=b.dataset;return s.value==='play'?((+x.play||1e9)-(+y.play||1e9))||(y.per-x.per):s.value==='value'?(y.value-x.value)||(y.per-x.per):(y.per-x.per)||(y.cash-x.cash)||(y.value-x.value)}).forEach(function(x){var v=!!ok[f](x.dataset);x.hidden=!v;if(v)n++;l.appendChild(x)});c.textContent=n+(n===1?' offer':' offers')+', '+words[s.value]+'.'}
t.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;f=b.dataset.f;[].forEach.call(t.querySelectorAll('button'),function(x){x.setAttribute('aria-pressed',x===b)});go()});s.addEventListener('change',go);go()})();`;

const CALC_CLIENT = `(function(){var $=function(i){return document.getElementById(i)},kind='spins',cap=0,ask=false,box=$('calc');
var m=function(n){return '£'+(Math.abs(n-Math.round(n))<.005?Math.round(n).toLocaleString('en-GB'):n.toLocaleString('en-GB',{minimumFractionDigits:2,maximumFractionDigits:2}))};
var num=function(i,lo){var v=parseFloat($(i).value);return isFinite(v)&&v>=lo?v:lo};
function setKind(k){kind=k;[].forEach.call(box.querySelectorAll('[data-k]'),function(b){b.setAttribute('aria-pressed',b.dataset.k===k)});[].forEach.call(box.querySelectorAll('[data-for]'),function(l){l.hidden=l.dataset.for!==k})}
function go(){var w=+$('c-wager').value,g=+$('c-game').value,o=bonusWork({kind:kind,spins:num('c-spins',0),each:num('c-each',0),bonus:num('c-bonus',0),wager:w,gameReturn:g,spinReturn:96,counts:+$('c-counts').value,stake:num('c-stake',.01),cap:cap});
$('o-value').textContent=m(o.value);$('o-bar').style.width=(o.face?Math.max(2,Math.min(100,o.value/o.face*100)):0)+'%';$('o-face').textContent=m(o.face);$('o-facel').textContent=kind==='spins'?'Spins worth':'Bonus';
$('o-start').textContent=m(o.start);$('o-startl').textContent=kind==='spins'?'Average winnings':'Bonus to play';$('o-clear').textContent=w?m(o.clear):'Nothing';$('o-rounds').textContent=w?o.rounds.toLocaleString('en-GB'):'None';
$('c-game').disabled=$('c-counts').disabled=!w;
var t=!w?(kind==='spins'?'No wagering: whatever the spins win is yours.':'No wagering on winnings. Play it once and what comes back is yours.'):o.value<=0?'This one doesn\\'t suit that game. Pick a game that counts in full and watch it climb.':'Worth '+m(o.value)+' on average once it\\'s cleared, from '+m(o.face)+(kind==='spins'?' of spins.':' of bonus.');
if(!w&&kind==='match'){$('o-value').textContent=m(o.face*g/100);$('o-start').textContent=m(o.face);$('o-bar').style.width=g+'%';$('c-game').disabled=false}
if(cap)t+=' This offer pays winnings up to '+m(cap)+'.';if(ask)t+=' The offer page doesn\\'t mention wagering, so check the terms and set it here.';$('o-say').textContent=t}
function pick(id){var p=P[id];cap=0;ask=false;if(p){cap=p.c;ask=p.q;setKind(p.k);if(p.k==='spins'){$('c-spins').value=p.s;$('c-each').value=p.e.toFixed(2)}else $('c-bonus').value=p.b;$('c-wager').value=p.w}go()}
box.addEventListener('click',function(e){var b=e.target.closest('[data-k]');if(b){$('c-offer').value='';cap=0;ask=false;setKind(b.dataset.k);go()}});
box.addEventListener('input',function(e){if(e.target.id==='c-offer')return;if(['c-spins','c-each','c-bonus'].indexOf(e.target.id)>-1){$('c-offer').value='';cap=0;ask=false}if(e.target.id==='c-wager')ask=false;go()});
$('c-offer').addEventListener('change',function(){pick(this.value)});var id=new URLSearchParams(location.search).get('offer');if(id&&P[id]){$('c-offer').value=id;pick(id)}else go()})();`;

module.exports = { buildOffers };
