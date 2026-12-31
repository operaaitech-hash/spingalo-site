---
slug: flat-betting
title: "Flat Betting Roulette Results: 25 Simulated Settings"
heading: "Flat betting in roulette: what a simulated £500 night looks like"
description: "Flat betting never changes the stake. £500 becomes £600 on {{d.L.target|pct1}} of nights (exact; simulated {{d.target|pct1}}), but the {{edge|pct2}} house edge makes the average night a loss."
social: "Flat betting on 25 settings: how the nights end when the stake never changes. Simulated nights set beside exact arithmetic, with the method and the data."
answer: "Flat betting puts the same stake on every spin, win or lose. On the standard night (£500, £10 on red, a single-zero wheel, standing up at £100 ahead or after 200 spins) it {{d|outcome}}. The other {{d.L.still|pct1}} of nights are still at the table when the 200 spins run out. The house edge is {{edge|gbp2}} for every £100 staked, whatever the plan."
more: "Those are exact figures, worked out by arithmetic from the rules of Spingala's Systems Lab with no random numbers. Beside them, {{d.sessions|int}} simulated nights gave {{d.target|pct2}} and {{d.bust|pct2}}, each within ±{{d.moe|fixed2}} points, and an average night of {{d.mean|result}}, give or take {{d.meanMoe|gbp2}}. Every £100 staked cost {{d.lostPer100|gbp3}} in this sample, give or take {{d.lostPer100Moe|gbp3}}."
guide: what-is-the-house-edge-in-roulette
guideText: "The house edge guide works through why the cost is a fixed share of what you stake."
faq:
  - q: "Does flat betting ever lose the whole bankroll?"
    a: "Rarely on a short night, more often on a long one. At £10 a spin from £500 the plan needs fifty more losses than wins, and over 200 spins it loses the whole £500 {{d.L.bust|pct2}} of the time. With no target and 500 spins it {{s.n500|lostOutcome}}. With 1,000 spins it {{s.n1000|lostOutcome}}."
  - q: "How long does £500 last at £10 a spin?"
    a: "Longer than with any plan that raises its stakes. On the standard night the average is {{d.L.avgSpins|int}} of the 200 spins, and most nights use all of them. The average cost is {{d.perSpin|pence}} a spin, which is 2.70% of £10. Given 1,000 spins and no target, the simulated nights lasted {{s.n1000.avgSpins|int}} spins on average before the money or the spins ran out."
  - q: "What changes if I flat bet a single number instead of red?"
    a: "The swings, not the price. On red the plan {{d|outcome}}. On a single number it {{s.straight|outcome}}. Long odds move the bankroll further on every win, so more nights get to the target, far more run out, and nights are shorter: {{s.straight.L.avgSpins|int}} spins on average. Every £100 staked still costs £2.70 on a single-zero wheel."
  - q: "Why does flat betting reach the target less often than Martingale?"
    a: "Because it never raises the stake to win back a loss. Getting £100 ahead at £10 a spin needs ten more wins than losses inside 200 spins. Flat betting {{d|outcome}}. Martingale {{o.martingale.d|outcome}}. The flat-betting nights that miss the target mostly end a little down and not at nothing: the middle simulated night finished {{d.median|result}}."
---
assert Object.keys(stake).length === 1 && stake["10"] === 100
assert d.L.still > 60
assert Object.values(o).every((x) => x.d.L.still <= d.L.still)
assert Math.abs(b1000.L.target - d.L.target) < 0.05 && Math.abs(b2000.L.target - d.L.target) < 0.05
assert Math.abs(b1000.L.mean - d.L.mean) < 0.05 && Math.abs(b2000.L.mean - d.L.mean) < 0.05
assert b1000.L.bust < 0.005 && b2000.L.bust < 0.005
assert b200.L.bust > 20
assert d.L.mean < o.martingale.d.L.mean
assert d.avgStaked > 2 * o.martingale.d.avgStaked
assert Object.values(o).every((x) => x.d.stakePerSpin >= d.stakePerSpin - 0.001)
assert d.longestLosingRunP99 === 13
assert straight.L.target > d.L.target && straight.L.bust > 30 && straight.L.mean > d.L.mean
assert Math.abs(nt.L.mean + 54.05) < 0.01
assert n1000.L.bust > 30

## rule

The same stake on every spin: one unit, £10 here, whatever happened on the spin before. Nothing is raised after a loss and nothing after a win. The only time the Lab changes the stake is when less than £10 is left, and then it stakes what remains. The night ends at £100 ahead, at nothing, or after 200 spins. In the app the plan is called Flat bet.

## notes

**Most nights are still going when the spins run out.** Flat betting stakes the same £10 every spin, so nothing forces the night to a quick end. On the standard setting {{d.L.still|pct1}} of nights are still at the table after spin 200, neither £100 ahead nor out of money. In the chart above that is the wide gap between the two curves, and no other system in the record leaves as many nights unfinished.

**The money behind it hardly matters.** With £500, £1,000 or £2,000 behind it, flat betting gets £100 ahead equally often, to a tenth of a point, and the average night is the same to within a few pence. From £500 it {{d|outcome}}. From £1,000 or £2,000 the whole bankroll is practically never lost in 200 spins. A bankroll five times the target is already more than 200 spins at £10 can lose on all but the rarest nights. Drop to £200 and the money runs out before the spins do far more often: the plan then {{s.b200|outcome}}.

**The smallest stake, and not the smallest average loss.** Flat betting puts less on the table per spin than any other plan here: £10, against an average of about {{o.martingale.d.stakePerSpin|gbp0}} for Martingale. Yet its average night, {{d.L.mean|result}}, is a bigger loss than Martingale's {{o.martingale.d.L.mean|result}}. The reason is time. A flat-betting night lasts {{d.L.avgSpins|int}} spins on average and a Martingale night {{o.martingale.d.L.avgSpins|int}}, so flat betting stakes {{d.L.avgStaked|gbp0}} a night to Martingale's {{o.martingale.d.L.avgStaked|gbp0}}. Both pay the same house edge on what they stake. Per spin, flat betting costs {{d.perSpin|pence}} and Martingale {{o.martingale.d.perSpin|pence}}.

**Its losses arrive slowly.** The plan loses the whole £500 {{d.L.bust|pct2}} of the time on this setting, and the worst tenth of the simulated nights finished {{d.p10|result}} or worse. The longest losing run of the middle night was {{d.longestLosingRunMedian|int}} spins, and in 99 nights in 100 it was {{d.longestLosingRunP99|int}} spins or fewer. At £10 a spin a run of 13 costs £130: uncomfortable, and a long way short of the bankroll.

**The bet changes the night more than anything else on this page.** Keep the £10 stake and move it from red to a single number, and the plan {{s.straight|outcome}}. Long odds make the bankroll swing harder, so more nights get to the target and far more run out. The nights are also shorter, {{s.straight.L.avgSpins|int}} spins on average, which is the only reason the average loss looks smaller. Every £100 staked costs the same £2.70 on any bet on a single-zero wheel.

**Time is the cost.** With no target, flat betting stakes £10 on every one of 200 spins, £2,000 in all, and the average night is {{nt.L.mean|result}}: 2.70% of £2,000. In the simulation {{nt.ahead|pct1}} of those nights ended in profit, by {{nt.aheadMean|gbp0}} on average, against that average over all nights of {{nt.L.mean|result}}. Stay for 1,000 spins and the plan {{s.n1000|lostOutcome}}. Nothing about the plan changed between those two rows except how long it sat there.
