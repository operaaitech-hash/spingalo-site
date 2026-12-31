---
slug: martingale
title: "Martingale Success Rate: Simulated and Exact Figures"
heading: "Martingale success rate: the simulated record and the exact figures"
description: "Martingale doubles after each loss. £500 becomes £600 on {{d.L.target|pct1}} of nights (exact; simulated {{d.target|pct1}}), but the {{edge|pct2}} house edge makes the average night a loss."
social: "How a Martingale night ends on 25 settings: simulated nights set beside exact arithmetic, with the method and the data to download."
answer: "Martingale doubles the stake after every loss and goes back to one unit after a win. On the standard night (£500, £10 on red, a single-zero wheel, standing up at £100 ahead or after 200 spins) it {{d|outcome}}. The house edge is {{edge|gbp2}} for every £100 staked, whatever the plan."
more: "Those are exact figures, worked out by arithmetic from the rules of Spingala's Systems Lab with no random numbers. Beside them, {{d.sessions|int}} simulated nights gave {{d.target|pct2}} and {{d.bust|pct2}}, each within ±{{d.moe|fixed2}} points, and an average night of {{d.mean|result}}, give or take {{d.meanMoe|gbp2}}. Every £100 staked cost {{d.lostPer100|gbp3}} in this sample, give or take {{d.lostPer100Moe|gbp3}}."
guide: martingale-roulette-explained
guideText: "The Martingale guide walks through the ladder with worked examples."
faq:
  - q: "What is the biggest Martingale bet on a £500 bankroll?"
    a: "From a £10 unit the ladder is £10, £20, £40, £80, £160. The next step would be £320, and after five losses a £500 bankroll cannot cover it, so the largest stake is whatever is left: between £190 and £280, depending on what was won earlier in the night. In {{d.cutByMoney|pct1}} of the simulated nights the plan asked for more than was left and the stake was cut to fit. The biggest stake of the middle night was {{d.biggestStakeMedian|gbp}}."
  - q: "How many losses in a row end a Martingale night?"
    a: "Six, on this setting. Five losses cost £310, the sixth stake is cut to everything that is left, and if it loses the bankroll is gone. The chance that any one series opens with six straight losses on a single-zero wheel is 1.83%, which is 19/37 multiplied by itself six times. In the simulated nights the longest losing run was six spins in {{run.6|pct1}} of nights. After a cut stake has won, fewer than six can be enough, because less money is left."
  - q: "Does a higher table limit help the Martingale?"
    a: "Only until the bankroll becomes the limit. On £500, a £200 maximum and a £1,000 maximum give nearly the same night. With £200 the plan {{s.m200|outcome}}. With £1,000 it {{d|outcome}}. The £1,000 limit never cut a stake on this setting, because the money ran out first."
  - q: "Why is the Martingale's average loss smaller than flat betting's?"
    a: "Because its night is shorter, not because it is cheaper. A Martingale night lasts {{d.L.avgSpins|int}} spins on average and stakes {{d.L.avgStaked|gbp0}} in total; a flat-betting night lasts {{o.flat.d.L.avgSpins|int}} spins and stakes {{o.flat.d.L.avgStaked|gbp0}}. Both pay the house edge of £2.70 per £100 staked, so the average nights are {{d.L.mean|result}} and {{o.flat.d.L.mean|result}}. Per spin, Martingale costs {{d.perSpin|pence}} and flat betting {{o.flat.d.perSpin|pence}}."
---
assert d.biggestStakeEver === 280
assert d.cutByTable === 0
assert stake["20"] > 0 && stake["40"] > 0 && stake["80"] > 0 && stake["160"] > 0 && stake["190"] > 0 && stake["280"] > 0
assert d.cutByMoney > 25 && d.cutByMoney < 35
assert d.bustWasAhead > 80
assert d.timeAhead > 60
assert s.m100.cutByTable > 40
assert Math.round(s.m50.L.avgSpins) > 3 * Math.round(d.L.avgSpins)
assert [b200, d, b1000, b2000].every((x) => x.ceiling - x.L.target > 1 && x.ceiling - x.L.target < 5)
assert b2000.avgStaked > d.avgStaked && b2000.L.mean < d.L.mean
assert nt.L.bust > 60 && nt.aheadMean > 500
assert d.longestLosingRunP99 === 6

## rule

The Lab starts every night on one unit, £10 here. After a loss it doubles the stake. After a win it goes back to one unit. If the doubled stake is more than the table maximum, or more than the money left, the Lab stakes the smaller amount and carries on, as you would have to at a real table. The night ends as soon as the bankroll is £100 up, when it reaches nothing, or after 200 spins.

## notes

**The ladder is short.** From a £10 unit the stakes run £10, £20, £40, £80, £160. Five losses in a row cost £310, and the sixth stake should be £320. A £500 bankroll that has not yet won anything has £190 left at that point, so the Lab puts down what is left. That is why the chart of biggest stakes further down has a step at every doubling and then a low shelf from £190 to £280. Each pound won earlier in the night moves the cut stake up by a pound, and the night stops at £100 ahead, so the shelf cannot pass £280.

**The cut stake is where nights are decided.** In {{d.cutByMoney|pct1}} of the simulated nights at least one stake was cut short by the money left. A cut stake that wins does not finish the series in profit. It only doubles what was left, and the plan drops back to £10 with ground still to make up. A cut stake that loses ends the night. Taken over every night, Martingale on this setting {{d|outcome}}.

**Losing nights usually start well.** Of the simulated nights that lost the whole bankroll, {{d.bustWasAhead|pct1}} had been ahead at some point. At their highest, those nights stood {{d.bustAvgPeakAhead|gbp}} up on average. Across all nights the bankroll was above £500 on {{d.timeAhead|pct0}} of the spins played. Being ahead most of the time and losing on average are both true of the same record: the average night is {{d.L.mean|result}}, because the nights that add £100 are paid for by the ones that give back £500.

**The table maximum only matters when it is low.** With a £1,000 maximum and £500 to play with, the limit never cut a stake: the money ran out first. Lower the maximum to £100 and it cut a stake in {{s.m100.cutByTable|pct1}} of nights, and the plan {{s.m100|outcome}}. At £50 the ladder is three steps long (£10, £20, £40) before the limit holds every stake at £50. Nights then last {{s.m50.L.avgSpins|int}} spins on average instead of {{d.L.avgSpins|int}}, and {{s.m50.L.still|pct1}} are still going when the 200 spins run out.

**More money buys more steps, not a lower price.** Each doubling of the bankroll adds roughly one step to the ladder. The bankroll table further down sets each size beside its ceiling, the share no plan can pass. Martingale sits a few points under the ceiling at every size, and it stakes more to get there: {{s.b2000.L.avgStaked|gbp0}} a night on average from £2,000 against {{d.L.avgStaked|gbp0}} from £500. The cost follows the staking, so the average night from £2,000 is {{s.b2000.L.mean|result}}.

**Without a target the same plan is a different night.** Told to play all 200 spins, Martingale {{nt|lostOutcome}}. The {{nt.ahead|pct1}} of simulated nights that ended in profit finished {{nt.aheadMean|gbp0}} ahead on average, against an average over all nights of {{nt.L.mean|result}}. That is what the progression buys: many small wins added together, set against the whole bankroll on the nights the ladder runs out.
