#!/usr/bin/env node
// Renders seo/published/*.md into real HTML pages in the site's own look, plus /guides/ index,
// the author page, the tracked /go/app-store/ redirect, sitemap.xml and llms.txt.
// No dependencies. Run from anywhere: node seo/build.js
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
// The owner's surname, split so this public file never contains it. Pages, config and built output must not.
const SURNAME = new RegExp(["ham", "mond"].join(""), "i");
const CFG = JSON.parse(fs.readFileSync(path.join(__dirname, "config.json"), "utf8"));
const SITE = `https://${CFG.domain}`;
const TODAY = new Date().toISOString().slice(0, 10);
// The stylesheet version comes from the file itself: a changed file always reaches readers, an unchanged one leaves the pages alone.
const SEO_CSS_V = parseInt(require("crypto").createHash("sha256").update(require("fs").readFileSync(require("path").join(__dirname, "..", "seo.css"))).digest("hex").slice(0, 8), 16);

const SECTIONS = {
  guide: { dir: "guides", label: "Guide", indexTitle: "Guides" },
  comparison: { dir: "compare", label: "Comparison", indexTitle: "Comparisons" },
  feature: { dir: "features", label: "Inside Spingala", indexTitle: "Features" },
  scenario: { dir: "for", label: "Spingala for", indexTitle: "Scenarios" },
};

// ---------- frontmatter (small YAML subset) ----------
function parseFrontmatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error("missing frontmatter");
  const lines = m[1].split("\n");
  const data = {};
  let i = 0;
  // Strip quotes only when they wrap the whole value, so a title ending in "Due" keeps its closing quote.
  const unquote = (s) => (s.length >= 2 && (s[0] === '"' || s[0] === "'") && s[s.length - 1] === s[0] ? s.slice(1, -1) : s);
  const scalar = (v) => {
    v = v.trim();
    if (/^\[.*\]$/.test(v)) return v.slice(1, -1).split(",").map((s) => unquote(s.trim())).filter(Boolean);
    if (v === "true") return true;
    if (v === "false") return false;
    return unquote(v);
  };
  while (i < lines.length) {
    const line = lines[i];
    const km = line.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (!km) { i++; continue; }
    const key = km[1];
    const rest = km[2];
    if (rest !== "") { data[key] = scalar(rest); i++; continue; }
    // block list
    const items = [];
    i++;
    while (i < lines.length && /^\s+(-|\w+:)/.test(lines[i])) {
      const lm = lines[i].match(/^\s+-\s*(.*)$/);
      if (lm) {
        const first = lm[1];
        const om = first.match(/^(\w+):\s*(.*)$/);
        if (om) {
          const obj = { [om[1]]: scalar(om[2]) };
          i++;
          while (i < lines.length && /^\s{3,}\w+:/.test(lines[i])) {
            const pm = lines[i].match(/^\s+(\w+):\s*(.*)$/);
            obj[pm[1]] = scalar(pm[2]);
            i++;
          }
          items.push(obj);
          continue;
        }
        items.push(scalar(first));
      }
      i++;
    }
    data[key] = items;
  }
  return { data, body: m[2] };
}

// ---------- markdown (small subset) ----------
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function inline(s) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, u) => `<a href="${u}"${/^https?:/.test(u) ? ' rel="noopener"' : ""}>${t}</a>`);
}
function markdown(md) {
  const lines = md.replace(/\r/g, "").split("\n");
  const out = [];
  let i = 0, firstPara = true, words = 0;
  const flushPara = (buf) => {
    const text = buf.join(" ").trim();
    if (!text) return;
    words += text.split(/\s+/).length;
    out.push(firstPara ? `<p class="answer">${inline(text)}</p>` : `<p>${inline(text)}</p>`);
    firstPara = false;
  };
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    let h;
    if ((h = l.match(/^(#{2,3})\s+(.*)$/))) {
      const lvl = h[1].length;
      const id = h[2].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      out.push(`<h${lvl} id="${id}">${inline(h[2])}</h${lvl}>`);
      words += h[2].split(/\s+/).length; i++; continue;
    }
    if (/^\|/.test(l)) {
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) { rows.push(lines[i]); i++; }
      const cells = (r) => r.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const head = cells(rows[0]);
      const body = rows.slice(2).map(cells);
      words += rows.join(" ").split(/\s+/).length;
      out.push(`<div class="table-wrap"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
      continue;
    }
    if (/^(-|\d+\.)\s/.test(l)) {
      const ordered = /^\d+\./.test(l);
      const items = [];
      while (i < lines.length && /^(-|\d+\.)\s/.test(lines[i])) {
        let item = lines[i].replace(/^(-|\d+\.)\s+/, "");
        i++;
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*(-|\d+\.)\s/.test(lines[i])) { item += " " + lines[i].trim(); i++; }
        items.push(item);
      }
      words += items.join(" ").split(/\s+/).length;
      out.push(`<${ordered ? "ol" : "ul"}>${items.map((t) => `<li>${inline(t)}</li>`).join("")}</${ordered ? "ol" : "ul"}>`);
      continue;
    }
    if (/^>\s?/.test(l)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) { buf.push(lines[i].replace(/^>\s?/, "")); i++; }
      words += buf.join(" ").split(/\s+/).length;
      out.push(`<blockquote class="quote">${inline(buf.join(" "))}</blockquote>`);
      continue;
    }
    const buf = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,3}\s|\||-\s|\d+\.\s|>)/.test(lines[i])) { buf.push(lines[i]); i++; }
    flushPara(buf);
  }
  return { html: out.join("\n"), words };
}

// ---------- load pages ----------
function loadPages() {
  const dir = path.join(__dirname, "published");
  return fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => {
    const src = fs.readFileSync(path.join(dir, f), "utf8");
    if (src.includes("—")) throw new Error(`em dash in ${f}`);
    if (SURNAME.test(src)) throw new Error(`surname in ${f}: the author is "Oliver" only`);
    const { data, body } = parseFrontmatter(src);
    const sec = SECTIONS[data.type];
    if (!sec) throw new Error(`unknown type in ${f}`);
    const { html, words } = markdown(body);
    return { ...data, file: f, section: sec, body: html, words, url: `/${sec.dir}/${data.slug}/`, abs: `${SITE}/${sec.dir}/${data.slug}/` };
  }).sort((a, b) => (b.published > a.published ? 1 : b.published < a.published ? -1 : a.title.localeCompare(b.title)));
}

// ---------- layout ----------
const brand = () => `<a class="brand" href="/" aria-label="Spingala home"><img class="tile" src="/assets/tile-64.png" alt="" width="32" height="32" style="width:32px;height:32px" /><img class="wordmark" src="/assets/wordmark.png" alt="Spingala" width="94" height="26" style="width:auto;height:26px" /></a>`;
// Conversion tracking (owner, 21 Dec 2026): every page loads the shared click tagger once, just before </body>.
// /go.js is a byte-for-byte copy of seo-playbook-vaultaire/runner/assets/go.js; never edit it here.
const GO_TAG = `<script src="/go.js" data-site="spingala" defer></script>`;
const HELP = `If gambling is a problem, the National Gambling Helpline is free and confidential on <b>0808 8020 133</b>, and <a href="https://www.begambleaware.org" rel="noopener">begambleaware.org</a> has more. 18+.`;
function shell({ title, description, canonical, body, jsonld, ogImage, extraHead = "", ogDescription }) {
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<link rel="canonical" href="${canonical}" />
<meta name="theme-color" content="#050F0B" />
<meta property="og:type" content="article" />
<meta property="og:site_name" content="Spingala" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(ogDescription || description)}" />
<meta property="og:url" content="${canonical}" />
<meta property="og:image" content="${ogImage}" />
<meta property="og:image:width" content="1800" />
<meta property="og:image:height" content="945" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="${ogImage}" />
${CFG.appLive ? `<meta name="apple-itunes-app" content="app-id=${CFG.appStoreId}, app-argument=${canonical}" />\n` : ""}${extraHead}<link rel="icon" type="image/png" sizes="256x256" href="/assets/favicon.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;500&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="/site.css?v=1797370000" />
<link rel="stylesheet" href="/seo.css?v=${SEO_CSS_V}" />
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join("\n")}
</head>
<body class="page">
<header class="nav scrolled" id="nav">
  <div class="wrap">
    ${brand()}
    <nav class="nav-links" id="links">
      <a href="/#learn">Learn</a>
      <a href="/guides/">Guides</a>
      <a href="/#try">Try it</a>
      <a href="/#pro">Pro</a>
      <a class="get" href="/go/app-store/?src=nav">${CFG.appLive ? "Download" : "Try it free"}</a>
    </nav>
    <button class="menu" id="menu" aria-label="Menu"><span></span><span></span></button>
  </div>
</header>
<main id="top">
${body}
</main>
<footer>
  <div class="wrap">
    <div>
      ${brand()}
      <p><b>An education and bankroll tool.</b> Roulette has a built-in house edge and no betting system changes it. The practice table uses play money. The Spingala app has no real-money gambling, no deposits and no links to gambling operators. 18+.</p>
      <p>${HELP}</p>
    </div>
    <div>
      <div class="links"><a href="/guides/">Guides</a><a href="/guides/#compare">Comparisons</a><a href="/casino-offers/">Casino offers</a><a href="/lab/">Lab results</a><a href="/about/${CFG.author.slug}/">Author</a><a href="/privacy.html">Privacy</a><a href="/support.html">Support</a><a href="/terms.html">Terms</a><a href="/tiktok/">Seen us on TikTok?</a><a href="https://www.tiktok.com/@spingala" rel="me noopener" target="_blank">TikTok</a><a href="https://www.facebook.com/profile.php?id=61597522924824" rel="me noopener" target="_blank">Facebook</a><a href="https://operasolutions.tech/portfolio/spingala/">Made by Opera Solutions</a></div>
      <p>${TODAY.slice(0, 4)} Opera AI Limited. Apple, the Apple logo and App Store are trademarks of Apple Inc.</p>
      <p>Spingala is published by Opera AI Limited, registered in England and Wales, company number 16422655. Registered office: Old Engineering Works, 47 Queens Road, Weybridge, KT13 9UH.</p>
    </div>
  </div>
</footer>
<script>
(function(){var t=document.getElementById('menu'),n=document.getElementById('nav');if(t)t.addEventListener('click',function(){n.classList.toggle('open')});})();
</script>
${GO_TAG}
</body>
</html>`;
}

const prettyDate = (d) => new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
const ctaHref = (slug) => (CFG.appLive ? `/go/app-store/?src=${slug}` : `/go/app-store/?src=${slug}`);

let LAB_URLS = []; // filled in main() once the Lab results pages are built, so guides can link to them
function dropDeadLinks(html, all) {
  const known = new Set(all.map((q) => q.url).concat(["/", "/guides/", "/privacy.html", "/terms.html", `/about/${CFG.author.slug}/`, "/app/play"], LAB_URLS));
  return html.replace(/<a href="(\/[^"]*)">([^<]*)<\/a>/g, (m, href, text) => (known.has(href.replace(/#.*$/, "")) ? m : text));
}

// Google Play: live since 22 Dec 2026 (com.spingala.app, UK). Every Play badge goes through /go/google-play/,
// which forwards to the listing with a referrer carrying the ?src= (utm_campaign) so Play Console can split installs.
const PLAY_ID = "com.spingala.app";
const PLAY_URL = `https://play.google.com/store/apps/details?id=${PLAY_ID}`;
const playBadge = (href, dataSrc) => `<a class="badge store" href="${href}"${dataSrc ? ` data-src="${dataSrc}"` : ""} aria-label="Get Spingala on Google Play"><img src="/assets/google-play-badge.png" alt="Get it on Google Play" width="161" height="48" /></a>`;

// Next step (owner, 21 Dec 2026): one short line and one button row straight after the opening answer on
// every guide, comparison and feature page. Same store badges and links as the home page; while the app is
// not on the App Store the row also carries the browser try button, since that is the action that works today.
// The bottom cta-block stays. ?src=<slug>-top keeps these clicks apart from the bottom CTA's ?src=<slug>.
function nextStep(slug) {
  const live = CFG.appLive;
  const href = `/go/app-store/?src=${slug}-top`;
  const apple = `<a class="badge store${live ? "" : " soon"}" href="${href}" aria-label="Spingala on the App Store${live ? "" : ", coming soon"}"><img src="/assets/app-store-badge.svg" alt="Download on the App Store" width="144" height="48" />${live ? "" : "<small>Coming soon</small>"}</a>`;
  const play = playBadge(`/go/google-play/?src=${slug}-top`);
  const line = live
    ? "Try it on a wheel with play money: Spingala is free on iPhone and Android."
    : "Try it on a wheel with play money: Spingala is free on Android now, the iPhone app is on its way, and the practice table runs free in your browser.";
  return `<div class="next-step"><p>${line}</p><div class="next-step-row"><div class="stores">${apple}${play}</div>${live ? "" : `<a class="cta-btn" href="${href}">${esc(CFG.ctaLabel)}</a>`}</div></div>`;
}

// The app box that closes every article.
function ctaBlock(slug) {
  return `<aside class="cta-block">
          <img src="/assets/tile-512.png" alt="" />
          <div>
            <p class="label">${CFG.appLive ? "Get the app" : "See it for yourself"}</p>
            <h3>Know the wheel <em>before</em> you play it.</h3>
            <p>${CFG.appLive ? "Spingala is free on iPhone and Android. Sixteen short lessons, a practice table with a system coach, and a lab that runs any system for thousands of nights in a second. Play money only." : "Spingala runs in your browser right now: a practice table with a system coach and play money. The iPhone app is on its way to the App Store."}</p>
            <a class="cta-btn" href="${ctaHref(slug)}">${CFG.appLive ? "Download Spingala" : esc(CFG.ctaLabel)}</a>
            <small>${HELP}</small>
          </div>
        </aside>`;
}
function renderPage(p, all) {
  p = { ...p, body: dropDeadLinks(p.body, all) };
  if (!p.body.includes('<p class="answer">')) throw new Error(`no opening answer paragraph in ${p.file}`);
  p.body = p.body.replace(/(<p class="answer">[\s\S]*?<\/p>)/, (m) => `${m}\n${nextStep(p.slug)}`);
  // "On this page" list (runner rule, 31 Dec 2026): before the first heading, on pages with five or more sections.
  const heads = [...p.body.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)];
  if (heads.length >= 5) {
    const items = heads.map((h) => `<li><a href="#${h[1]}">${h[2].replace(/<[^>]+>/g, "")}</a></li>`).join("");
    p.body = p.body.replace("<h2 ", () => `<nav class="toc" aria-label="On this page"><p>On this page</p><ul>${items}</ul></nav>\n<h2 `);
  }
  const related = (p.related || []).map((s) => all.find((q) => q.slug === s)).filter(Boolean);
  const faq = p.faq || [];
  const sources = p.sources || [];
  const howto = p.howto || [];
  const crumbs = [
    { "@type": "ListItem", position: 1, name: "Spingala", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: p.section.indexTitle, item: `${SITE}/guides/` },
    { "@type": "ListItem", position: 3, name: p.title, item: p.abs },
  ];
  const jsonld = [
    {
      "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.description,
      datePublished: p.published, dateModified: p.modified || p.published, mainEntityOfPage: p.abs, inLanguage: "en-GB",
      image: `${SITE}/assets/og-hero-spingala-v1.jpg`,
      author: { "@type": "Person", name: CFG.author.name, url: `${SITE}/about/${CFG.author.slug}/`, ...(CFG.author.sameAs.length ? { sameAs: CFG.author.sameAs } : {}) },
      publisher: { "@type": "Organization", "@id": `${SITE}/#organization`, name: "Spingala", url: `${SITE}/`, sameAs: ["https://www.tiktok.com/@spingala", "https://www.facebook.com/profile.php?id=61597522924824"], logo: { "@type": "ImageObject", url: `${SITE}/assets/tile-512.png` } },
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs },
  ];
  if (faq.length) jsonld.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
  if (howto.length) jsonld.push({ "@context": "https://schema.org", "@type": "HowTo", name: p.title, step: howto.map((s, i) => ({ "@type": "HowToStep", position: i + 1, text: s })) });

  const body = `
<article class="article">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Spingala</a><span>/</span><a href="/guides/">${p.section.indexTitle}</a><span>/</span><span>${esc(p.title)}</span></nav>
    <header class="article-head">
      <p class="label">${p.section.label}</p>
      <h1>${esc(p.title)}</h1>
      <p class="byline">By <a href="/about/${CFG.author.slug}/">${CFG.author.name}</a>, ${CFG.author.role} · ${prettyDate(p.published)}${p.modified && p.modified !== p.published ? ` · Updated ${prettyDate(p.modified)}` : ""} · ${Math.max(2, Math.round(p.words / 220))} min read</p>
      <p class="notice">This is education, not a way to make money. No betting system beats the house edge in the long run, and nothing here is a tip. Play money only. 18+.</p>
    </header>
    <div class="article-grid">
      <div class="article-body">
        ${p.body}
        ${faq.length ? `<h2 id="faq">Questions people ask</h2>\n<div class="faq-list">${faq.map((f, i) => `<details${i === 0 ? " open" : ""}><summary><span>${String(i + 1).padStart(2, "0")}</span>${esc(f.q)}<i>+</i></summary><p>${inline(f.a)}</p></details>`).join("\n")}</div>` : ""}
        ${sources.length ? `<h2 id="sources">Sources</h2>\n<ul class="sources">${sources.map((s) => `<li><a href="${s.url}" rel="noopener">${esc(s.title)}</a></li>`).join("")}</ul>` : ""}
        ${ctaBlock(p.slug)}
      </div>
      <aside class="article-side">
        ${related.length ? `<div class="side-box"><p class="label">Related reading</p><ul>${related.map((r) => `<li><a href="${r.url}">${esc(r.title)}</a></li>`).join("")}</ul></div>` : ""}
        <div class="side-box author-box">
          <img src="${CFG.author.image}" alt="${esc(CFG.author.name)}" />
          <p class="label">Written by</p>
          <b>${CFG.author.name}</b>
          <span>${CFG.author.role}</span>
          <a href="/about/${CFG.author.slug}/">About Oliver</a>
        </div>
      </aside>
    </div>
  </div>
</article>`;
  return shell({ title: `${p.title} · Spingala`, description: p.description, canonical: p.abs, body, jsonld, ogImage: `${SITE}/assets/og-hero-spingala-v1.jpg` });
}

function renderIndex(all) {
  const groups = Object.entries(SECTIONS).map(([type, sec]) => ({ type, sec, pages: all.filter((p) => p.type === type) })).filter((g) => g.pages.length);
  const body = `
<section class="index-head">
  <div class="wrap">
    <p class="label">Guides</p>
    <h1>Roulette, <em>properly</em> explained.</h1>
    <p class="lede">Every betting system worked through with the real arithmetic, the odds and payouts of every bet, what the house actually keeps, and how to size a bankroll so a night out stays a night out. Written by the founder of Spingala and checked against published research. Education, not tips.</p>
  </div>
</section>
${groups.map((g) => `
<section class="index-group" id="${g.sec.dir}">
  <div class="wrap">
    <h2>${g.sec.indexTitle}</h2>
    <div class="index-grid">
      ${g.pages.map((p) => `<a class="index-card" href="${p.url}"><p class="label">${g.sec.label}</p><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><span>${prettyDate(p.modified || p.published)}</span></a>`).join("\n")}
    </div>
  </div>
</section>`).join("\n")}
<section class="index-group">
  <div class="wrap"><p class="help">${HELP}</p></div>
</section>`;
  const jsonld = [{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Spingala guides", url: `${SITE}/guides/`, hasPart: all.map((p) => ({ "@type": "Article", headline: p.title, url: p.abs })) }];
  return shell({ title: "Guides · Spingala", description: "Every roulette betting system worked through with real arithmetic, the odds of every bet, the house edge explained, and how to set a bankroll. Education, not tips.", canonical: `${SITE}/guides/`, body, jsonld, ogImage: `${SITE}/assets/og-hero-spingala-v1.jpg` });
}

function renderAuthor(all) {
  const a = CFG.author;
  const body = `
<section class="index-head">
  <div class="wrap author-page">
    <img src="${a.image}" alt="${esc(a.name)}" />
    <div>
      <p class="label">About the author</p>
      <h1>${esc(a.name)}</h1>
      <p class="lede">${esc(a.role)}</p>
      <p>${esc(a.bio)}</p>
      <p>Every guide on this site shows its arithmetic, links to its sources and is updated when something changes. If you spot an error, email <a class="gold" href="mailto:opera@operasolutions.tech">opera@operasolutions.tech</a>.</p>
      ${a.sameAs.length ? `<p>${a.sameAs.map((u) => `<a class="gold" href="${u}" rel="me noopener">${u.replace(/^https?:\/\/(www\.)?/, "")}</a>`).join(" · ")}</p>` : ""}
    </div>
  </div>
</section>
<section class="index-group">
  <div class="wrap">
    <h2>Guides by ${esc(a.name.split(" ")[0])}</h2>
    <div class="index-grid">
      ${all.map((p) => `<a class="index-card" href="${p.url}"><p class="label">${p.section.label}</p><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p></a>`).join("\n")}
    </div>
  </div>
</section>`;
  const jsonld = [{ "@context": "https://schema.org", "@type": "Person", name: a.name, jobTitle: a.role, url: `${SITE}/about/${a.slug}/`, image: `${SITE}${a.image}`, "@id": `${SITE}/about/${a.slug}/#person`, ...(a.sameAs.length ? { sameAs: a.sameAs } : {}), worksFor: { "@type": "Organization", "@id": `${SITE}/#organization`, name: "Spingala", url: `${SITE}/` } }];
  return shell({ title: `${a.name} · Spingala`, description: a.bio.slice(0, 155), canonical: `${SITE}/about/${a.slug}/`, body, jsonld, ogImage: `${SITE}/assets/og-hero-spingala-v1.jpg` });
}

function renderGo() {
  const live = CFG.appLive;
  const target = live
    ? `https://apps.apple.com/app/apple-store/id${CFG.appStoreId}?mt=8` + (CFG.providerId ? `&pt=${CFG.providerId}` : "")
    : CFG.appStoreUrl;
  return `<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Opening Spingala</title><meta name="robots" content="noindex, nofollow" /><meta name="theme-color" content="#050F0B" />
<link rel="icon" type="image/png" href="/assets/favicon.png" />
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#050F0B;color:#F3EEE2;font-family:Inter,system-ui,sans-serif;text-align:center}a{color:#D4AA52}img{width:56px;display:block;margin:0 auto 16px;border-radius:12px}</style>
<script>
(function(){
  var q=new URLSearchParams(location.search), src=(q.get('src')||'direct').replace(/[^a-z0-9-]/gi,'').slice(0,80);
  var live=${live ? "true" : "false"};
  var url=live ? ${JSON.stringify(target)} + '&ct=web_g_' + src : ${JSON.stringify(target)};
  try{ localStorage.setItem('spingala_src', src); }catch(e){}
  document.addEventListener('DOMContentLoaded',function(){ var a=document.getElementById('l'); if(a) a.href=url; });
  setTimeout(function(){ location.replace(url); }, 60);
})();
</script></head>
<body><div><img src="/assets/tile-64.png" alt="" /><p>Opening Spingala. <a id="l" href="${target}">Continue</a> if nothing happens.</p></div>
${GO_TAG}
</body></html>`;
}

function renderGoPlay() {
  return `<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Opening Spingala</title><meta name="robots" content="noindex, nofollow" /><meta name="theme-color" content="#050F0B" />
<link rel="icon" type="image/png" href="/assets/favicon.png" />
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#050F0B;color:#F3EEE2;font-family:Inter,system-ui,sans-serif;text-align:center}a{color:#D4AA52}img{width:56px;display:block;margin:0 auto 16px;border-radius:12px}</style>
<script>
(function(){
  var q=new URLSearchParams(location.search), src=(q.get('src')||'direct').replace(/[^a-z0-9-]/gi,'').slice(0,80);
  // Creator links (src=tiktok or tiktok-<creator>) reach Play as utm_source=tiktok (standing requirement 3).
  var source=/^tiktok/i.test(src)?'tiktok':'spingala.app';
  var url=${JSON.stringify(PLAY_URL)} + '&referrer=' + encodeURIComponent('utm_source=' + source + '&utm_medium=web&utm_campaign=' + src);
  try{ localStorage.setItem('spingala_src', src); }catch(e){}
  document.addEventListener('DOMContentLoaded',function(){ var a=document.getElementById('l'); if(a) a.href=url; });
  setTimeout(function(){ location.replace(url); }, 60);
})();
</script></head>
<body><div><img src="/assets/tile-64.png" alt="" /><p>Opening Spingala. <a id="l" href="${PLAY_URL}">Continue</a> if nothing happens.</p></div>
${GO_TAG}
</body></html>`;
}

// /tiktok/: the landing page for people who saw a video and searched the name ("Found by name", owner 17 Dec 2026).
// Every store link carries the visitor's ?src= (default tiktok); /go/app-store/ turns it into ct=web_g_<src> once live.
// Answers come from seo/FACTS.md only. No creator names, quotes or reviews.
const TIKTOK_GUIDES = ["roulette-odds-and-payouts-table", "what-is-the-house-edge-in-roulette", "martingale-roulette-explained"];
function renderTiktok(all) {
  const live = CFG.appLive;
  const url = `${SITE}/tiktok/`;
  const title = "Seen Spingala on TikTok?";
  const description = "Seen Spingala on TikTok? It is a roulette learning app: short lessons, a practice wheel with play money and a systems lab. Try it free in your browser. 18+.";
  const faq = [
    { q: "Is Spingala free?", a: `Yes to start. The version in your browser on this site is free. In the iPhone app the course, the practice table, Betting Buddies and the free edges are free, and Spingala Pro is an optional £4.99 a month with a 7-day free trial that you can cancel any time in Settings.` },
    { q: "How does it work?", a: `The app has five tabs: Home, Learn, Play, Buddies and Tools. Learn has 16 short lessons of two to four minutes, each ending in a quick check. Play starts you with £100 of play money on a wheel with the 37 pockets in true order, and a coach can call the next stake for the system you are learning. Tools has the Systems Lab, which runs a system for thousands of nights in a second.` },
    { q: "Is it on iPhone or Android?", a: live ? `Both. Spingala is on the App Store for iPhone and on Google Play for Android, and the browser version on this site works on computers too.` : `Spingala is on Google Play for Android now. The iPhone app is on its way to the App Store, and until then the browser version on this site works on iPhone, Android and computers.` },
    { q: "Where does it work?", a: `Anywhere you can open this website, because the real app runs in the page. It is written in English with stakes in pounds, and it is for adults only (18+).` },
    { q: "Is Spingala safe and legit?", a: `It is a learning tool, not a casino. Everything uses play money: there are no deposits, no withdrawals, no real bets and no links to casinos or betting sites. Spingala is published by a company registered in England and Wales, and the company details are at the bottom of every page. The [Spingala privacy policy](/privacy.html) sets out what the app stores: your progress stays on your phone, and there is no tracking, no advertising and no account to create.` },
    { q: "How do I contact you?", a: `Use the [support page](/support.html). You can email from there and you hear back from a person, usually within a working day.` },
  ];
  const guides = TIKTOK_GUIDES.map((s) => all.find((p) => p.slug === s)).filter(Boolean);
  const badge = `<a class="badge store${live ? "" : " soon"}" data-src="/go/app-store/?src=" href="/go/app-store/?src=tiktok" aria-label="Spingala on the App Store${live ? "" : ", coming soon"}"><img src="/assets/app-store-badge.svg" alt="Download on the App Store" width="144" height="48" />${live ? "" : "<small>Coming soon</small>"}</a>`;
  const body = `
<section class="tiktok">
  <div class="wrap">
    <p class="label">Spingala, the roulette learning app</p>
    <h1>Seen Spingala on <em>TikTok?</em></h1>
    <p class="lede">Spingala is an app that teaches roulette: short lessons, a practice wheel with play money, and a lab that shows how betting systems behave over thousands of spins.</p>
    <p class="lede">${live ? "It is on the App Store for iPhone and Google Play for Android, and you can also try the real app free in your browser." : "It is on Google Play for Android now, the iPhone app is on its way to the App Store, and you can try the real app free in your browser right now."}</p>
    <div class="tiktok-ctas"><div class="stores">${badge}${playBadge("/go/google-play/?src=tiktok", "/go/google-play/?src=")}</div><a class="cta-btn" href="/#try">Try it in your browser</a></div>
    <p class="tiktok-full"><a href="/app/play">Open the Spingala practice table full screen</a></p>
    <p class="tiktok-small">Play money only &nbsp;·&nbsp; No real bets &nbsp;·&nbsp; 18+</p>
  </div>
</section>
<section class="tiktok-more">
  <div class="wrap">
    <div class="article-body">
      <h2 id="faq">Questions people ask</h2>
      <div class="faq-list">${faq.map((f, i) => `<details${i === 0 ? " open" : ""}><summary><span>${String(i + 1).padStart(2, "0")}</span>${esc(f.q)}<i>+</i></summary><p>${inline(f.a)}</p></details>`).join("\n")}</div>
      <h2 id="guides">Start with these guides</h2>
      <ul>${guides.map((g) => `<li><a href="${g.url}">${esc(g.title)}</a></li>`).join("")}</ul>
      <p><a href="/guides/">All guides</a></p>
    </div>
  </div>
</section>
<script>
(function(){
  var s='tiktok';
  try{ s=(new URLSearchParams(location.search).get('src')||'tiktok').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,80)||'tiktok'; }catch(e){}
  try{ localStorage.setItem('spingala_src', s); }catch(e){}
  [].forEach.call(document.querySelectorAll('a[data-src]'), function(a){ a.href=a.getAttribute('data-src')+s; });
})();
</script>`;
  const plain = (t) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  const jsonld = [
    { "@context": "https://schema.org", "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description, inLanguage: "en-GB", isPartOf: { "@id": `${SITE}/#website` }, about: { "@id": `${SITE}/#app` } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Spingala", item: `${SITE}/` }, { "@type": "ListItem", position: 2, name: title, item: url }] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })) },
  ];
  return shell({ title: `${title} The roulette learning app · Spingala`, description, canonical: url, body, jsonld, ogImage: `${SITE}/assets/og-hero-spingala-v1.jpg` });
}

// The embedded app (/app/, an Expo web export copied in by hand) ships with no <title>, description or
// canonical, so Google writes its own snippet when it shows /app/play. Stamp brand-first head tags into
// each exported page on every build, so they survive a re-export. Not in the sitemap: the home page is
// the page we want found; these are the iframe's screens.
const APP_HEAD = {
  "play.html": { path: "/app/play", title: "Spingala app: free roulette practice table in your browser", description: "Spingala's practice table: £100 of play money, a European single-zero wheel and a coach for eight betting systems. Free in your browser. 18+." },
  "index.html": { path: "/app/", title: "Spingala app: learn roulette, free in your browser", description: "Spingala is a roulette learning app: plain-English lessons, a practice table with play money and a lab for betting systems. Free in your browser. 18+." },
  "learn.html": { path: "/app/learn", title: "Spingala app: 16 short roulette lessons", description: "Spingala's roulette course: 16 lessons of two to four minutes, 7 on the basics and 9 on betting systems, each ending in a quick check. Try it in your browser. 18+." },
  "lab.html": { path: "/app/lab", title: "Spingala app: Systems Lab, test a betting system", description: "Spingala's Systems Lab runs a betting system for thousands of sessions and shows how often it hits its target or busts. Flat and Martingale are free. 18+." },
  "planner.html": { path: "/app/planner", title: "Spingala app: roulette session planner", description: "Spingala's session planner: what a roulette session costs per hour, stop-loss and stop-win sizing and what a bonus is worth. Try it in your browser. 18+." },
  "edges.html": { path: "/app/edges", title: "Spingala app: the roulette edges library", description: "Spingala's edges library rates 34 claimed roulette edges from 0 to 5, from wheel bias to prediction apps, and says which are real. 12 are free. 18+." },
  "buddies.html": { path: "/app/buddies", title: "Spingala app: Betting Buddies, play money with friends", description: "Spingala's Betting Buddies: join a play-money roulette table with a six-character code, chat while you play, no accounts. Free in your browser. 18+." },
  "tools.html": { path: "/app/tools", title: "Spingala app: roulette tools, lab, planner and tracker", description: "Spingala's roulette tools: the Systems Lab, the session planner, the edges library and a wheel-bias tracker, in one place. Try them in your browser. 18+." },
  "tracker.html": { path: "/app/tracker", title: "Spingala app: roulette wheel-bias tracker", description: "Spingala's bias tracker: log real roulette spins and a chi-square test says whether the results look biased or are just noise. In your browser. 18+." },
};
// Paywall, onboarding, Expo's route list and duplicate route files: keep them out of the index.
const APP_NOINDEX = ["_sitemap.html", "+not-found.html", "subscribe.html", "welcome.html"];
function tagAppShell() {
  const dir = path.join(ROOT, "app");
  if (!fs.existsSync(dir)) return 0;
  let n = 0;
  const files = fs.readdirSync(dir).filter((x) => x.endsWith(".html"));
  for (const sub of ["(tabs)", "edge", "lesson"]) {
    const d = path.join(dir, sub);
    if (fs.existsSync(d)) for (const x of fs.readdirSync(d).filter((y) => y.endsWith(".html"))) { files.push(`${sub}/${x}`); APP_NOINDEX.push(`${sub}/${x}`); }
  }
  for (const f of files) {
    const file = path.join(dir, f);
    let html = fs.readFileSync(file, "utf8").replace(/<!--spingala-head-->[\s\S]*?<!--\/spingala-head-->/, "").replace(/<!--spingala-go-->[\s\S]*?<!--\/spingala-go-->/, "");
    // Every app screen loads the shared click tagger too (conversion tracking, owner 21 Dec 2026).
    html = html.replace(/<\/body>/, `<!--spingala-go-->${GO_TAG}<!--/spingala-go--></body>`);
    let tags = "";
    if (APP_HEAD[f]) {
      const m = APP_HEAD[f];
      tags = `<title>${esc(m.title)}</title><meta name="description" content="${esc(m.description)}"/><link rel="canonical" href="${SITE}${m.path}"/><meta property="og:title" content="${esc(m.title)}"/><meta property="og:description" content="${esc(m.description)}"/><meta property="og:url" content="${SITE}${m.path}"/><meta property="og:site_name" content="Spingala"/><meta property="og:image" content="${SITE}/assets/tile-512.png"/>`;
    } else if (APP_NOINDEX.includes(f)) {
      tags = `<meta name="robots" content="noindex"/>`;
    }
    if (!html.includes("<!--spingala-go-->")) { console.error(`app go.js: no </body> in app/${f}`); process.exit(1); }
    if (tags) {
      html = html.replace(/<meta charSet="utf-8"\/>/, (m) => `${m}<!--spingala-head-->${tags}<!--/spingala-head-->`);
      if (!html.includes("<!--spingala-head-->")) { console.error(`app head: no charset meta in app/${f}`); process.exit(1); }
    }
    fs.writeFileSync(file, html);
    n++;
  }
  return n;
}

function writeOut(rel, content) {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
}

function main() {
  const all = loadPages();
  // The Lab results section (/lab/) is built first, so that guides may link to its pages. See seo/lab.js.
  const lab = require("./lab.js").buildLab({ ROOT, SITE, CFG, TODAY, esc, inline, markdown, parseFrontmatter, shell, nextStep, prettyDate, ctaBlock, all });
  LAB_URLS = lab.known;
  // The casino offers section (/casino-offers/), from the file the daily offers job writes. See seo/casino-offers.js.
  const offers = require("./casino-offers.js").buildOffers({ ROOT, SITE, CFG, esc, shell, nextStep, prettyDate, ctaBlock });
  LAB_URLS = LAB_URLS.concat(offers.known);
  // Test only: render and check the Lab pages (with LAB_JSON, against another export) and write nothing.
  if (process.env.LAB_DRY) { console.log(`${lab.summary} (dry run, nothing written)`); return; }
  // clear generated folders
  for (const sec of Object.values(SECTIONS)) fs.rmSync(path.join(ROOT, sec.dir), { recursive: true, force: true });
  fs.rmSync(path.join(ROOT, "lab"), { recursive: true, force: true });
  for (const f of lab.files) writeOut(f.rel, f.content);
  fs.rmSync(path.join(ROOT, "casino-offers"), { recursive: true, force: true });
  for (const f of offers.files) writeOut(f.rel, f.content);
  if (process.env.LAB_PREVIEW_HELD) for (const pg of lab.heldPages) { const f = path.join(process.env.LAB_PREVIEW_HELD, pg.rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, pg.html); }
  for (const p of all) writeOut(`${p.section.dir}/${p.slug}/index.html`, renderPage(p, all));
  writeOut("guides/index.html", renderIndex(all));
  writeOut(`about/${CFG.author.slug}/index.html`, renderAuthor(all));
  writeOut("go/app-store/index.html", renderGo());
  writeOut("go/google-play/index.html", renderGoPlay());
  writeOut("tiktok/index.html", renderTiktok(all));
  const appTagged = tagAppShell();

  const staticPages = [
    { loc: `${SITE}/`, lastmod: TODAY, priority: "1.0" },
    { loc: `${SITE}/guides/`, lastmod: all[0]?.modified || all[0]?.published || TODAY, priority: "0.8" },
    { loc: `${SITE}/tiktok/`, lastmod: TODAY, priority: "0.6" },
    { loc: `${SITE}/about/${CFG.author.slug}/`, lastmod: TODAY, priority: "0.4" },
    { loc: `${SITE}/privacy.html`, lastmod: "2026-12-21", priority: "0.2" },
    { loc: `${SITE}/support.html`, lastmod: "2026-12-21", priority: "0.2" },
    { loc: `${SITE}/terms.html`, lastmod: "2026-12-21", priority: "0.2" },
  ];
  const urls = staticPages.concat(all.map((p) => ({ loc: p.abs, lastmod: p.modified || p.published, priority: "0.7" })), lab.sitemap, offers.sitemap);
  writeOut("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`).join("\n")}\n</urlset>\n`);

  const llms = [
    "# Spingala",
    "",
    "> Spingala is a roulette education and bankroll app for iPhone: sixteen plain-English lessons, a practice table with play money and a system coach, a lab that simulates any betting system for thousands of sessions, an edges library and a wheel-bias tracker. No real-money gambling. No system beats the house edge and the app says so. 18+.",
    "",
    "## Pages",
    `- [Home](${SITE}/): what Spingala is, the course, the practice table, the Systems Lab, Betting Buddies and Spingala Pro`,
    `- [Guides](${SITE}/guides/): every guide, comparison and feature page`,
    `- [Seen Spingala on TikTok?](${SITE}/tiktok/): what the app is, how to try it, and the questions new viewers ask`,
    `- [About ${CFG.author.name}](${SITE}/about/${CFG.author.slug}/): who writes the guides`,
  ];
  for (const [type, sec] of Object.entries(SECTIONS)) {
    const pages = all.filter((p) => p.type === type);
    if (!pages.length) continue;
    llms.push("", `## ${sec.indexTitle}`);
    for (const p of pages) llms.push(`- [${p.title}](${p.abs}): ${p.description}`);
  }
  llms.push(...offers.llms);
  llms.push(...lab.llms);
  llms.push("", "## Legal and support", `- [Privacy policy](${SITE}/privacy.html)`, `- [Support](${SITE}/support.html)`, `- [Terms](${SITE}/terms.html)`);
  writeOut("llms.txt", llms.join("\n") + "\n");
  // The author is "Oliver" only: fail if the surname reaches any built page.
  const hits = [];
  const scan = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.name === ".git" || e.name === "seo" || e.name === "node_modules") continue;
    const f = path.join(d, e.name);
    if (e.isDirectory()) scan(f);
    else if (/\.(html|txt|xml|js|json|css)$/.test(e.name) && SURNAME.test(fs.readFileSync(f, "utf8"))) hits.push(path.relative(ROOT, f));
  } };
  scan(ROOT);
  if (hits.length) { console.error(`surname found in built output:\n${hits.join("\n")}`); process.exit(1); }
  // Conversion tracking: /go.js must match the runner's copy and every page (built or hand-made) must load it.
  const RUNNER_GO = "/Users/clawd/Desktop/seo-playbook-vaultaire/runner/assets/go.js";
  if (!fs.existsSync(path.join(ROOT, "go.js"))) { console.error("go.js missing at the site root"); process.exit(1); }
  if (fs.existsSync(RUNNER_GO) && !fs.readFileSync(RUNNER_GO).equals(fs.readFileSync(path.join(ROOT, "go.js")))) {
    console.error("go.js differs from the runner's copy: cp " + RUNNER_GO + " go.js"); process.exit(1);
  }
  const noGo = [];
  const scanGo = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.name === ".git" || e.name === "seo" || e.name === "node_modules" || e.name === "_expo" || e.name === "assets") continue;
    const f = path.join(d, e.name);
    if (e.isDirectory()) scanGo(f);
    else if (e.name.endsWith(".html") && (fs.readFileSync(f, "utf8").match(/src="\/go\.js"/g) || []).length !== 1) noGo.push(path.relative(ROOT, f));
  } };
  scanGo(ROOT);
  if (noGo.length) { console.error(`pages without exactly one go.js tag:\n${noGo.join("\n")}`); process.exit(1); }
  console.log(offers.summary);
  console.log(lab.summary);
  for (const w of lab.warnings) console.log(`lab WARNING: ${w}`);
  console.log(`built ${all.length} pages, sitemap (${urls.length} urls), llms.txt, app head tags on ${appTagged} files`);
}
if (require.main === module) main();
module.exports = { parseFrontmatter, markdown, SECTIONS };
