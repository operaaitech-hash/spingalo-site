#!/usr/bin/env node
// Moves up to N pages from seo/queue to seo/published (stamping today's date) then builds.
// node seo/publish.js [count] [slug ...]
const fs = require("fs"), path = require("path"), cp = require("child_process");
const Q = path.join(__dirname, "queue"), P = path.join(__dirname, "published");
const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, "config.json"), "utf8"));
const args = process.argv.slice(2);
const n = /^\d+$/.test(args[0]) ? Number(args.shift()) : cfg.guidesPerDay;
const today = new Date().toISOString().slice(0, 10);
let files = fs.readdirSync(Q).filter((f) => f.endsWith(".md")).sort();
if (args.length) files = args.map((s) => `${s}.md`).filter((f) => files.includes(f));
const picked = files.slice(0, n);
for (const f of picked) {
  let src = fs.readFileSync(path.join(Q, f), "utf8");
  src = src.replace(/^published:.*$/m, `published: ${today}`).replace(/^modified:.*$/m, `modified: ${today}`);
  fs.writeFileSync(path.join(P, f), src);
  fs.unlinkSync(path.join(Q, f));
  const slug = (src.match(/^slug:\s*(.*)$/m) || [])[1];
  const type = (src.match(/^type:\s*(.*)$/m) || [])[1];
  const query = (src.match(/^query:\s*(.*)$/m) || [])[1] || "";
  fs.appendFileSync(path.join(__dirname, "LOG.md"), `| ${today} | ${slug} | ${type} | new (seed) | ${query} | n/a | n/a | guides index, related reading |\n`);
  console.log("published", slug);
}
cp.execFileSync("node", [path.join(__dirname, "build.js")], { stdio: "inherit" });
