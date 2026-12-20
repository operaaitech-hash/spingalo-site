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
Also then (hand-edited, not built): on index.html drop the "Coming soon" labels and the "Free to try in your browser" hero line, and add the App Store listing URL to the MobileApplication JSON-LD (`downloadUrl` and `sameAs`). If an Android app ever reaches Google Play, add /go/google-play/ (same pattern as /go/app-store/) forwarding to the Play listing with `&referrer=utm_source%3Dtiktok%26utm_campaign%3D<src>`, and put the Play badge on /tiktok/.

/app/ is the Expo web export of the real app (the home page iframes /app/play?seed=1). The export has no <title>, description or canonical, so `tagAppShell()` in build.js stamps them (between `<!--spingala-head-->` markers, from `APP_HEAD`) into app/*.html on every build, and noindexes the paywall, onboarding, route list and duplicate route files. After re-exporting the app into /app/, run `node seo/build.js` again before committing.

/tiktok/ ("Seen Spingala on TikTok?") is built by `renderTiktok()` in build.js. Creator links use https://spingala.app/tiktok/?src=tiktok-<creator>; the page copies src (default tiktok, lowercased, a-z 0-9 and hyphen) onto every store link, so once live Apple sees ct=web_g_tiktok-<creator>. The three guides it links are `TIKTOK_GUIDES`. No creator names, quotes, reviews or Opera mention on that page.
