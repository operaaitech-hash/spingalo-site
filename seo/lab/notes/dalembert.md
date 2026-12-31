---
slug: dalembert
title: "D'Alembert System Results: Simulated on 25 Settings"
heading: "d'Alembert in roulette: what the simulation shows about small steps"
description: "D'Alembert moves one unit at a time. £500 becomes £600 on {{d.L.target|pct1}} of nights (exact; simulated {{d.target|pct1}}), but the {{edge|pct2}} house edge makes the average night a loss."
social: "How a d'Alembert night ends on 25 settings: simulated nights set beside exact arithmetic, with the method and the data to download."
answer: "d'Alembert adds one unit to the stake after a loss and takes one off after a win. On the standard night (£500, a £10 unit on red, a single-zero wheel, standing up at £100 ahead or after 200 spins) it {{d|outcome}}. The house edge is {{edge|gbp2}} for every £100 staked, whatever the plan."
more: "Those are exact figures, worked out by arithmetic from the rules of Spingala's Systems Lab with no random numbers. Beside them, {{d.sessions|int}} simulated nights gave {{d.target|pct2}} and {{d.bust|pct2}}, each within ±{{d.moe|fixed2}} points, and an average night of {{d.mean|result}}, give or take {{d.meanMoe|gbp2}}. Every £100 staked cost {{d.lostPer100|gbp3}} in this sample, give or take {{d.lostPer100Moe|gbp3}}."
guide: dalembert-system-explained
guideText: "The d'Alembert guide follows the stakes spin by spin."
faq:
  - q: "What are the d'Alembert stakes from a £10 unit?"
    a: "£10, then £10 more after every loss and £10 less after every win, never below £10. Nine losses in a row take the stake from £10 to £90 and cost £450, so the tenth stake of £100 is more than a £500 bankroll has left. In the simulated nights the biggest stake of the middle night was {{d.biggestStakeMedian|gbp}}, and in 99 nights in 100 it was {{d.biggestStakeP99|gbp}} or less."
  - q: "Why does d'Alembert lose the bankroll more often than Martingale?"
    a: "Because its stakes stay raised for longer, so it puts more on the table. d'Alembert {{d|outcome}}, staking about {{d.stakePerSpin|gbp0}} a spin on average. Martingale {{o.martingale.d|outcome}}, staking about {{o.martingale.d.stakePerSpin|gbp0}} a spin. Both pay the house edge of £2.70 per £100 staked."
  - q: "What does la partage do to a d'Alembert night?"
    a: "It halves the price on even-money bets, because half the stake comes back when zero lands. On a French wheel with la partage d'Alembert {{s.french|outcome}}. On the standard single-zero wheel it {{d|outcome}}. The cost per £100 staked is £1.35 with la partage and £2.70 without."
---
assert Object.values(o).every((x) => x.d.L.bust <= d.L.bust)
assert d.stakePerSpin > o.martingale.d.stakePerSpin + 5
assert d.avgStaked > o.martingale.d.avgStaked
assert d.timeAhead < 50 && o.martingale.d.timeAhead > 60
assert d.cutByTable === 0 && s.m200.cutByTable === 0
assert s.m100.cutByTable > 3 && s.m100.cutByTable < 10 && Math.abs(s.m100.L.target - d.L.target) < 0.05
assert s.b2000.avgStaked > 2 * d.avgStaked
assert nt.L.bust > 65 && n1000.L.bust > 95
assert s.french.L.exact === true

## rule

The Lab's d'Alembert starts on one unit, £10 here. After a loss it adds one unit to the stake. After a win it takes one unit off, and it never goes below one unit. If the stake is more than the table maximum or the money left, the Lab stakes the smaller amount and carries on. The night ends at £100 ahead, at nothing, or after 200 spins.

## notes

**The gentlest ladder in the record, and the most nights lost on the standard setting.** d'Alembert adds one unit after a loss and takes one off after a win, so from £10 it goes £10, £20, £30 and on up. Nothing doubles. Yet on the standard night it loses the whole £500 more often than any of the other eight systems: it {{d|outcome}}.

**Small steps, large stakes.** The stake comes down as slowly as it went up. After a bad spell the stake is still several units up many spins later, because each win takes only one unit off. Averaged over the night that is about {{d.stakePerSpin|gbp0}} a spin, more than Martingale's {{o.martingale.d.stakePerSpin|gbp0}}, and {{d.L.avgStaked|gbp0}} staked a night against Martingale's {{o.martingale.d.L.avgStaked|gbp0}}. The house edge is charged on that total.

**It needs wins and losses to even out.** A loss followed by a win leaves the plan one unit ahead on the pair, because the winning stake is one unit bigger than the losing one. So a night where the losses are answered by wins creeps ahead a unit at a time. The trouble is the nights where the losses stay in front: each extra loss raises the stake, and the stake stays raised. Nine losses in a row cost £450, and the tenth stake of £100 is more than is left. In {{d.cutByMoney|pct1}} of the simulated nights a stake was cut to the money left.

**It spends less than half the night ahead.** Across the simulated nights the bankroll was above £500 on {{d.timeAhead|pct0}} of the spins played. For Martingale the figure is {{o.martingale.d.timeAhead|pct0}}. d'Alembert's nights tend to dip first and climb back, and the ones that do not climb back are the lost ones.

**The table maximum hardly matters.** The stakes never get near £1,000, or £200. A £100 maximum cut a stake in {{s.m100.cutByTable|pct1}} of the simulated nights, and to a tenth of a point the night is the same: the plan {{s.m100|outcome}}.

**The bankroll matters a great deal.** With £2,000 behind it the plan {{s.b2000|outcome}}. It gets to the target more often, and stakes {{s.b2000.L.avgStaked|gbp0}} a night on average to do it, which is why the average loss is larger than on £500.

**With no target the stakes have all night to climb.** Playing all 200 spins, d'Alembert {{nt|lostOutcome}}, having staked {{nt.L.avgStaked|gbp0}} on average. The {{nt.ahead|pct1}} of simulated nights that ended in profit finished {{nt.aheadMean|gbp0}} ahead on average, against that average over all nights of {{nt.L.mean|result}}. Over 1,000 spins it {{s.n1000|lostOutcome}}.
