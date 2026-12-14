# Spingala SEO pages

Follows ~/Desktop/seo-playbook-vaultaire/SEO_PLAYBOOK.md and SITE_SPEC.md. Same tooling as callby-site/seo.

- `config.json` site, App Store id 6838870080, `appLive` (false until the app is on sale), provider id, author.
- `FACTS.md` the only source of product claims. `LOG.md` one line per publish.
- `queue/*.md` written, not yet live. `published/*.md` live.
- `node seo/check.js` validates every page (frontmatter, links, length, em dashes).
- `node seo/publish.js [n] [slug...]` moves n pages (default config guidesPerDay) from queue to published, stamps dates, logs, builds.
- `node seo/build.js` renders published pages to /guides, /compare, /features, /for, plus /guides/index.html, /about/oliver/ (author page), /go/app-store/, sitemap.xml and llms.txt.
- Deploy: `git add -A && git commit && git push origin main` (the site folder is the GitHub Pages repo operaaitech-hash/spingalo-site, CNAME spingala.app).

Author: "Oliver", first name only (owner, 14 Dec 2026). Never write his surname or link his LinkedIn in any page,
frontmatter or config. Photo: assets/people/oliver.jpg (black and white, 400x400). check.js and build.js fail if the
surname appears. The old author URL (the folder under about/ named with his full name) is a hand-kept,
nameless noindex redirect to /about/oliver/ that the build leaves alone: keep it so old links still work.

When the app goes live: set `appLive: true` in config.json, rebuild, deploy. The /go/app-store page then forwards to the App Store campaign link with ct=web_g_<slug>, and every page gets the Smart App Banner meta.
