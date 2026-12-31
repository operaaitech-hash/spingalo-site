---
slug: fibonacci
title: "Fibonacci Roulette: Simulated Results and Exact Odds"
heading: "Fibonacci in roulette: a longer simulated night at the same price"
description: "Fibonacci climbs a step after a loss. £500 becomes £600 on {{d.L.target|pct1}} of nights (exact; simulated {{d.target|pct1}}), but the {{edge|pct2}} house edge makes the average night a loss."
social: "How a Fibonacci night ends on 25 settings: simulated nights set beside exact arithmetic, with the method and the data to download."
answer: "Fibonacci climbs the sequence 1, 1, 2, 3, 5, 8 one step after each loss and drops back two steps after a win. On the standard night (£500, a £10 unit on red, a single-zero wheel, standing up at £100 ahead or after 200 spins) it {{d|outcome}}. The house edge is {{edge|gbp2}} for every £100 staked, whatever the plan."
more: "Those are exact figures, worked out by arithmetic from the rules of Spingala's Systems Lab with no random numbers. Beside them, {{d.sessions|int}} simulated nights gave {{d.target|pct2}} and {{d.bust|pct2}}, each within ±{{d.moe|fixed2}} points, and an average night of {{d.mean|result}}, give or take {{d.meanMoe|gbp2}}. Every £100 staked cost {{d.lostPer100|gbp3}} in this sample, give or take {{d.lostPer100Moe|gbp3}}."
guide: fibonacci-roulette-system
guideText: "The Fibonacci guide works the sequence through with examples."
faq:
  - q: "What are the Fibonacci stakes from a £10 unit?"
    a: "£10, £10, £20, £30, £50, £80, £130, £210, £340: each stake is the two before it added together. In the Lab a loss moves one step up the sequence and a win moves two steps back, and a win on any of the first three steps goes back to the start. Seven losses from the start cost £330, and the eighth stake of £210 is more than a £500 bankroll has left."
  - q: "How does Fibonacci compare with Martingale on the same night?"
    a: "It climbs more slowly, lasts longer and stakes more in total. Fibonacci {{d|outcome}}, over {{d.L.avgSpins|int}} spins on average. Martingale {{o.martingale.d|outcome}}, over {{o.martingale.d.L.avgSpins|int}} spins. Both pay the house edge of £2.70 per £100 staked; Fibonacci stakes {{d.L.avgStaked|gbp0}} a night and Martingale {{o.martingale.d.L.avgStaked|gbp0}}."
  - q: "What happens to Fibonacci with no stop target?"
    a: "Over 200 spins it {{nt|lostOutcome}}. The simulated nights that kept some money finished {{nt.notBustMean|gbp0}} up on average, against that average over all nights of {{nt.L.mean|result}}. The lost-bankroll share is so close to a half that the middle night is not a steady figure: it was {{nt.median|result}} in this sample and would be the whole £500 down if a little over half the nights were lost."
---
assert d.L.avgSpins > 2 * o.martingale.d.L.avgSpins
assert d.avgStaked > o.martingale.d.avgStaked && d.L.mean < o.martingale.d.L.mean
assert Object.entries(stake).every(([p, v]) => v <= stake["210"])
assert stake["170"] > 0 && d.biggestStakeEver === 210
assert d.L.still > 0.4 && ["martingale", "grand_martingale", "dalembert", "labouchere", "oscars_grind"].every((k) => o[k].d.L.still < 0.01)
assert nt.medianKnifeEdge === true && Math.abs(nt.L.bust - 50) < 1
assert nt.notBustMean > 300 && nt.L.mean < -80
assert s.m50.cutByTable > 50 && s.m50.L.still > 10
assert n50.L.bust < 20 && n1000.L.bust > 85

## rule

The Lab's Fibonacci starts on one unit, £10 here. After a loss it moves one step up the sequence 1, 1, 2, 3, 5, 8, 13, 21, where each number is the two before it added together. After a win it moves two steps back, and a win on any of the first three steps returns it to the start. If the stake is more than the table maximum or the money left, the Lab stakes the smaller amount and carries on. The night ends at £100 ahead, at nothing, or after 200 spins.

## notes

**A slower climb and a longer night.** From a £10 unit the stakes run £10, £10, £20, £30, £50, £80, £130, £210. One win does not clear a losing run, as it does in Martingale. It takes roughly one win for every two losses to get back to the start. So the stakes rise more gently and the night lasts longer: {{d.L.avgSpins|int}} spins on average against Martingale's {{o.martingale.d.L.avgSpins|int}}.

**Longer nights mean more staked.** Fibonacci stakes {{d.L.avgStaked|gbp0}} a night on this setting and Martingale {{o.martingale.d.L.avgStaked|gbp0}}. Both pay the house edge on what they stake, which is why the gentler-looking plan has the larger average loss. Fibonacci {{d|outcome}}. Martingale {{o.martingale.d|outcome}}.

**Seven losses from a fresh start reach the wall.** The first seven stakes add up to £330. The eighth should be £210, and a £500 bankroll that has won nothing yet has £170 left. In {{d.cutByMoney|pct1}} of the simulated nights a stake was cut to the money left. The biggest stake of the night was the full £210 in {{stake.210|pct1}} of nights, the most common single value on the chart further down.

**It is the one loss-chasing plan that is sometimes still at the table.** After 200 spins {{d.L.still|pct2}} of Fibonacci nights are still playing, with the night undecided either way. For Martingale, Grand Martingale, d'Alembert, Labouchere and Oscar's Grind that share rounds to nothing. Fibonacci's steps back are small enough that a night can drift for a long time a little below where it started.

**Take the target away and the nights split down the middle.** Playing all 200 spins, Fibonacci {{nt|lostOutcome}}. The other half mostly did well: the simulated nights that kept some money finished {{nt.notBustMean|gbp0}} up on average, and over all nights the average is still {{nt.L.mean|result}}. Because the lost-bankroll share sits so close to a half, the middle night is not a steady figure here. It was {{nt.median|result}} in this sample, and a fraction of a point more lost nights would make it the whole £500.

**Time moves the figures faster than anything else.** With no target and 50 spins the plan {{s.n50|lostOutcome}}. With 1,000 spins it {{s.n1000|lostOutcome}}. The rule is the same in both rows. The longer night simply gives the seven-loss run more chances to arrive.

**A low table maximum turns it into a long, flat night.** With a £50 maximum the sequence stops climbing at its fifth step. The limit cut a stake in {{s.m50.cutByTable|pct1}} of the simulated nights, the average night ran to {{s.m50.L.avgSpins|int}} spins, and the plan {{s.m50|outcome}}, with {{s.m50.L.still|pct1}} of nights still going at the end.
