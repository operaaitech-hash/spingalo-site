# Spingala facts for guides (source of truth for product claims)

Written 2026-12-07 from the app code (~/Desktop/SPINGALA/app: src/data/lessons.ts, edges.ts, myths.ts, src/lib/sim.ts, coach.ts, bias.ts, iap.ts, README.md) and the live site. Pages may state a product fact only if it is here or on the site. Never promise winnings. Never link to or recommend a casino in a guide; the one place that links to casinos is /casino-offers/ (see below).

## What Spingala is
- An education and bankroll tool for roulette on iPhone and Android. Play money only: no real-money gambling, no deposits, no links to gambling operators. 18+.
- App Store record 6838870080 (bundle com.spingala.app), publisher Opera AI Limited. Approved by Apple and LIVE on the App Store from 2026-12-30: https://apps.apple.com/gb/app/spingala/id6838870080 (174 territories). Every App Store link goes through /go/app-store/?src=<slug>.
- Store status 2026-12-30: LIVE on both stores. Google Play: "Spingala: Learn Roulette", com.spingala.app, https://play.google.com/store/apps/details?id=com.spingala.app. App Store: "Spingala: Learn Roulette". Free with Spingala Pro £4.99 a month (7-day free trial). Say "free on iPhone and Android". The browser version on the home page (#try) also works.
- Social profiles: TikTok https://www.tiktok.com/@spingala, Facebook https://www.facebook.com/profile.php?id=61597522924824.
- Five tabs: Home, Learn, Play, Buddies, Tools.
- Contact: opera@operasolutions.tech (as on the site's support page). Helpline shown in the footer: 0808 8020 133 (National Gambling Helpline, run by GamCare); begambleaware.org.

## Learn (plain-English course)
- 16 two-minute lessons: 7 basics (what roulette actually is; reading the table; how payouts work; your first spin step by step; the casino's cut in plain words; what a betting system is; playing safely) and 9 system lessons (flat betting, Martingale, Paroli, d'Alembert, Fibonacci, Labouchere, 1-3-2-6, James Bond, Oscar's Grind).
- Each lesson has a tap-through demo and a short check (quiz) at the end. Lesson progress and badges are tracked.
- Corrected 2026-12-27 from the embedded app bundle (LESSONS in app/_expo/static/js/web/__common-*.js): lessons are NOT all two minutes. Basics: what roulette is 2, reading the table 3, payouts 3, first spin 2, casino's cut 2, what a system is 3, playing safely 2 (17 min). Systems: flat 2, Martingale 3, Paroli 2, d'Alembert 2, Fibonacci 3, Labouchere 4, 1-3-2-6 2, James Bond 2, Oscar's Grind 2 (22 min). 39 minutes in all. Only the first three basics have a live demo (wheel, then table twice); the rest use worked steps. Each quiz has 3 questions except flat and d'Alembert (2). Say "short lessons" or "two to four minutes", never "16 two-minute lessons".
- En prison is 1.35% only under the classic French rule; where a second zero loses the held stake it is 19/1369, about 1.39% (Wizard of Odds imprisonment table, Wikipedia gives 1.35% to 1.38%). La partage is exactly 1.35%.
- A myths screen covers eight common claims (red is "due", hot and cold numbers, systems that "beat" the wheel, the birthday paradox, the hidden-number guessing game, physicists predicting the ball, AI cracking roulette, biased wheels).

## Play (practice table)
- Starts with £100 of play money. Chips are placed exactly as at a casino table: straight-up, split, street, corner, line, dozen, column, red/black, odd/even, low/high.
- An animated wheel with the 37 pockets in true order. European single-zero wheel by default.
- A system coach announces the next stake for whichever system is selected: flat, Martingale, Paroli, d'Alembert, Fibonacci, 1-3-2-6, Labouchere, Oscar's Grind. Each coach carries a risk label (flat and Paroli and 1-3-2-6 low; d'Alembert and Oscar's Grind medium; Fibonacci and Labouchere high; Martingale very high).

## Tools
- Systems Lab: a Monte Carlo simulator that runs a system for thousands of sessions and reports how often the session hit its target, went bust or survived; median and mean result; best and worst; a histogram (bust, down more than half, down, flat, up, up more than half) and a sample bankroll path. Inputs: wheel (European 2.70%, American 5.26%, French la partage 1.35% on even-money bets), bet type (red/black, dozen, corner, split, straight-up), unit stake, bankroll, table maximum, spins per session, target. The site says "five thousand nights in a second". Lab systems (corrected 2026-12-15 from the embedded app bundle, lab and sim code, and the home page's "9 systems"): nine, not eight: flat, Martingale, Grand Martingale (double and add one unit after a loss), Fibonacci, d'Alembert, Labouchere, Paroli, Oscar's Grind, 1-3-2-6. Flat and Martingale are free in the Lab, the other seven are Pro. Grand Martingale is in the Lab only: it has no lesson and no coach. The Lab runs one bet type per run (so no James Bond spread) and no custom rules. Defaults: European wheel, even-money bet, £500 bankroll, £10 unit, £1,000 table maximum, 200 spins, £100 target, 5,000 sessions ("nights").
- Edges library (corrected 2026-12-10 from the embedded app bundle, src/data/edges.ts): 34 entries rated 0 to 5 (real 5, rules 6, promo 5, bankroll 5, systems 11, scams 2). 12 free: wheel bias, single-zero, la partage, five-number bet, triple-zero, which box you pick, Kelly says zero, bold play, expected cost per hour, Martingale, prediction apps, licence check. Ratings: visual ballistics 5; wheel bias, table tilt, deposit bonus 4; late bets, single-zero, la partage, triple-zero, cashback, free bets, tournaments 3; dealer signature, five-number, slow tables, comps, bold play 2; which box, stop maths, cost per hour, variance, licence check 1; Kelly, every system, prediction apps 0. Six categories: real edges (wheel bias tracking, table tilt and drop zone, visual ballistics and timing, dealer signature, late betting windows); house-edge cutters (play single-zero only, la partage and en prison, never place the five-number bet, avoid triple-zero versions, which box you pick changes the swings not the cost, slow tables cost less); promo and comp edges (deposit bonuses, cashback, comps, free bets, tournaments); bankroll and session (Kelly says zero, bold play, stop-win and stop-loss maths, expected cost per hour, pick your variance on purpose); systems lab; scam detector (prediction apps and AI tipsters, licence and payout audit check). Some entries are free, most are Pro. The site says "34 rated" for Pro.
- Bias tracker: log real spins, then a chi-square test across pockets and a sector z-test say whether the results look biased or are just noise.
- Session planner and stake calculator: expected cost per hour, stop-loss and stop-win sizing, what a bonus is really worth.

## Lab results (/lab/, the simulated record)
- What it is: nine Lab systems, each on 25 settings (the Lab default plus 24 with one thing changed), at least 1,000,000 simulated nights per setting. Every figure on /lab/ comes from seo/data/lab.json; never type one by hand. Guides that quote the Lab default night use the same exact figures (Martingale 80.4% reach +£100, 19.6% lose the £500, average £17.33 down).
- Wording that must hold on every Lab page: say "simulated" or "simulation" in the title, H1 and description. Lead with the exact figure where one exists and put the simulated one beside it with its nights and margin. The 15 settings with no exact figure are marked "simulation only". The cost is always the house edge (£2.70 per £100 on one zero); the simulated price is "in this sample" with its margin, and no sentence says a system costs more or less than the house edge. A sentence with a reached-the-target share also gives the lost-bankroll share and the average result. "Lost the whole bankroll", not "lost the lot". Never "best" for a system; no system is named as ahead of another unless exact figures settle it or the gap is larger than the two margins added together. No only/first/largest claims. Share text (og/twitter) carries no percentages and no loss figures.
- App facts used there: the Lab runs up to 10,000 nights at a time (5,000 by default); result labels are "Hit the target", "Went bust", "Still standing"; flat betting and Martingale are free, the other seven need Spingala Pro.
- Pages out: /lab/, /lab/method/, /lab/martingale/, /lab/flat-betting/, /lab/labouchere/. Built and held (seo/lab/release.json): Fibonacci, d'Alembert. A system page needs every setting at 1,000,000 nights and a notes file (seo/lab/notes/<system>.md) of its own.
- The pages only describe runs that are in the export. Nothing says when nights are added. "Updated", dateModified and sitemap lastmod move only when a printed figure changes; pooled updates are published monthly at most.
- No reuse terms are stated for the CSV until the owner chooses them.

## Betting Buddies
- Create or join a table with a six-character code (letters and numbers, like K7MQ2X, per the app's Buddies screen; joining needs a connection; a shared plan card has a "Load on my table" button that sets it up with the first chip already down), invite through the share sheet, chat while playing, send a system across with one tap. No accounts and no sign-ups. Falls back to phone-only mode if the API is unreachable.

## Spingala Pro
- £4.99 a month, 7-day free trial, cancel any time in Settings (App Store subscription spingala_pro_monthly). Unlocks the full edges library, every system in the Systems Lab, the bias tracker, the calculators, and monthly new edges and studio notes. Free tier includes the course, the practice table, Buddies and the free edges.

## The arithmetic the app teaches (use these exact figures)
- European wheel: 37 pockets (0 to 36). Straight-up pays 35 to 1. Expected value of a £1 straight-up bet: (1/37)(35) + (36/37)(-1) = -1/37 = -0.027027 = -2.70%.
- Even-money bet (18 winning pockets of 37): (18/37)(1) + (19/37)(-1) = -1/37 = -2.70%. Every standard bet on a single-zero wheel has the same -2.70% expectation.
- French la partage: half the stake back on even-money bets when zero hits: (18/37)(1) + (18/37)(-1) + (1/37)(-0.5) = -0.5/37 = -1.35%. En prison is equivalent in expectation under the classic French rule (about 1.39% if a second zero loses the held stake; see the 2026-12-27 note above).
- American wheel: 38 pockets (0, 00, 1 to 36). Straight-up still pays 35 to 1: (1/38)(35) + (37/38)(-1) = -2/38 = -5.26%. The five-number bet (0, 00, 1, 2, 3) pays 6 to 1: (5/38)(6) + (33/38)(-1) = -3/38 = -7.89%, the worst bet on the table.
- Triple-zero wheels: 39 pockets, straight-up pays 35 to 1: -3/39 = -7.69%.
- Probability of losing an even-money bet on a European wheel: 19/37 = 0.5135. Probability of n losses in a row: (19/37)^n. 5 in a row 3.57%; 6 in a row 1.83%; 7 in a row 0.94%; 8 in a row 0.48%; 9 in a row 0.25%; 10 in a row 0.13%.
- Martingale from a £5 unit: stakes 5, 10, 20, 40, 80, 160, 320, 640, 1,280. After 8 losses the total staked is £1,275 and the 9th stake is £1,280; a £1,000 table maximum or a £1,000 bankroll stops the sequence before then.
- Long run: profit divided by total staked converges to the house edge for any staking plan (Long-term behavior of casino games, arXiv 2512.20818). Labouchere raises the chance of a small win and the size of the rare loss (arXiv 1707.00529). Prediction is only possible with physical measurement of a real wheel (Small and Tse, arXiv 1204.6412), not from past numbers. Bias-betting maths: arXiv 1602.06943. AI betting agents underperform random picks (arXiv 2407.20276). A Birthday Attack on Roulette (arXiv 1309.7608) was withdrawn by its author because the maths was wrong.

## Positioning rules for every page
- Spingala never claims a system beats the house. The framing is education and bankroll control: see the ride you are choosing before you choose it.
- In guides: no casino names as recommendations, no affiliate links, no bonus codes, no "win" promises. The /casino-offers/ section is the exception, set out next. UK readers: begambleaware.org and 0808 8020 133 in every guide footer.

## Casino offers (/casino-offers/, live 31 Dec 2026)
- Welcome offers from UK casinos compared in pounds, a no-wagering list, a bonus calculator and a "how we check" page. Website only: never link to it from the app, the app's web build in /app/ or a store listing.
- "No links to gambling operators" is a statement about the app. Write it that way.
- Every offer comes from seo/data/casino-offers.json, written by the daily job after finding the casino's exact wording on its own page and its active licence on the Gambling Commission register. Never type an offer, a spin count or a bonus into a guide by hand: link to the page instead.
- Tone: positive and confident, with bankroll skill as part of the fun. Each offer keeps its key terms, 18+ and licence beside it. No promise of winnings. "Spins worth" is spins times spin value. Averages are called averages.
- No casino pays to be listed. If that changes, the page says so beside the link.
- UK rule behind the "10x is the most" line: Gambling Commission code 5.1.1, in force 19 January 2026.

## Author
- Every guide is by Oliver, founder of Spingala. First name only since 14 Dec 2026: never write his surname and never link his LinkedIn. Author page /about/oliver/.
