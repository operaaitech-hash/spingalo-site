#!/usr/bin/env node
// Validates every page in seo/queue and seo/published: frontmatter, type, related slugs, internal links, length, em dashes.
const fs = require("fs"), path = require("path");
// The owner's surname, split so this public file never contains it. Pages and config must not.
const SURNAME = new RegExp(["ham", "mond"].join(""), "i");
const { parseFrontmatter, markdown, SECTIONS } = require("./build.js");
const dirs = ["published", "queue"].map((d) => path.join(__dirname, d));
const pages = [];
for (const d of dirs) for (const f of fs.readdirSync(d).filter((f) => f.endsWith(".md"))) {
  const src = fs.readFileSync(path.join(d, f), "utf8");
  const { data, body } = parseFrontmatter(src);
  pages.push({ f, dir: path.basename(d), data, body, src });
}
const slugs = new Set(pages.map((p) => p.data.slug));
const urlOf = (p) => `/${SECTIONS[p.data.type].dir}/${p.data.slug}/`;
// The Lab results pages (/lab/) that are out: the hub, the method page and one page per released system.
const labRelease = JSON.parse(fs.readFileSync(path.join(__dirname, "lab", "release.json"), "utf8"));
const labUrls = ["/lab/", "/lab/method/"].concat(labRelease.released.map((id) => `/lab/${parseFrontmatter(fs.readFileSync(path.join(__dirname, "lab", "notes", `${id}.md`), "utf8")).data.slug}/`));
const urls = new Set(pages.map(urlOf).concat(["/", "/guides/", "/privacy.html", "/terms.html", "/support.html", "/#try", "/#learn", "/#pro", "/app/play", "/casino-offers/", "/casino-offers/no-wagering/", "/casino-offers/bonus-calculator/", "/casino-offers/how-we-check/"], labUrls));
let errors = 0;
for (const p of pages) {
  const e = [];
  for (const k of ["title", "slug", "description", "query", "type", "published", "modified"]) if (!p.data[k]) e.push(`missing ${k}`);
  if (!SECTIONS[p.data.type]) e.push(`bad type ${p.data.type}`);
  if (p.data.slug + ".md" !== p.f) e.push(`slug does not match filename`);
  if (p.src.includes("—")) e.push("em dash");
  if (SURNAME.test(p.src)) e.push("surname (the author is \"Oliver\" only)");
  if ((p.data.description || "").length > 170) e.push(`description ${p.data.description.length} chars`);
  for (const r of p.data.related || []) if (!slugs.has(r)) e.push(`related slug unknown: ${r}`);
  for (const m of p.body.matchAll(/\]\((\/[^)]+)\)/g)) if (!urls.has(m[1].replace(/#.*$/, ""))) e.push(`internal link unknown: ${m[1]}`);
  const { words } = markdown(p.body);
  if (p.data.type === "guide" && (words < 800 || words > 2200)) e.push(`guide length ${words} words`);
  if (!(p.data.faq || []).length) e.push("no faq");
  if (p.data.type === "guide" && !(p.data.sources || []).length) e.push("guide with no sources");
  if (e.length) { errors += e.length; console.log(`${p.dir}/${p.f}: ${e.join("; ")}`); }
}
const cfgSrc = fs.readFileSync(path.join(__dirname, "config.json"), "utf8");
if (SURNAME.test(cfgSrc)) { errors++; console.log("config.json: surname (the author is \"Oliver\" only)"); }
console.log(`${pages.length} pages checked, ${errors} problems`);
process.exit(errors ? 1 : 0);
