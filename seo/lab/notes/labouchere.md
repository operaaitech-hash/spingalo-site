---
slug: labouchere
title: "Labouchere Success Rate: Simulation and Exact Check"
heading: "Labouchere in roulette: simulated nights that are over in seven spins"
description: "Labouchere works down a number list. £500 becomes £600 on {{d.L.target|pct1}} of nights (exact; simulated {{d.target|pct1}}), but the {{edge|pct2}} house edge makes the average night a loss."
social: "How a Labouchere night ends on 25 settings, from the 1-2-3-4 line: simulated nights set beside exact arithmetic, with the method and the data."
answer: "Labouchere takes each stake from a line of numbers, 1-2-3-4, crossing two off after a win and adding one after a loss. On the standard night (£500, a £10 unit on red, a single-zero wheel, standing up at £100 ahead or after 200 spins) it {{d|outcome}}, and the night is over in {{d.L.avgSpins|fixed1}} spins on average. The house edge is {{edge|gbp2}} for every £100 staked, whatever the plan."
more: "Those are exact figures, worked out by arithmetic from the rules of Spingala's Systems Lab with no random numbers. Beside them, {{d.sessions|int}} simulated nights gave {{d.target|pct2}} and {{d.bust|pct2}}, each within ±{{d.moe|fixed2}} points, and an average night of {{d.mean|result}}, give or take {{d.meanMoe|gbp2}}. Every £100 staked cost {{d.lostPer100|gbp3}} in this sample, give or take {{d.lostPer100Moe|gbp3}}."
guide: labouchere-system-explained
guideText: "The Labouchere guide works a full line through, spin by spin."
faq:
  - q: "What line does the Lab use for Labouchere?"
    a: "1-2-3-4, counted in units. With a £10 unit that is £10, £20, £30 and £40, a line worth £100, and the first stake is the two ends added together: £50. A win crosses off both ends. A loss adds the stake just lost to the end of the line. When the line is empty it starts again from 1-2-3-4."
  - q: "How many spins does a Labouchere night last?"
    a: "On the standard night, {{d.L.avgSpins|fixed1}} on average, and {{stake.50|pct1}} of the simulated nights were over in two spins, both wins. A bigger target takes longer. With a £250 target the average is {{s.t250.L.avgSpins|int}} spins, and the plan {{s.t250|outcome}}."
  - q: "Why does Labouchere reach the target a little more often than Martingale?"
    a: "The gap is about three tenths of a point on this setting, and the two plans pay the same price. Labouchere {{d|outcome}}. Martingale {{o.martingale.d|outcome}}. Labouchere's nights are shorter, so it stakes less in total ({{d.L.avgStaked|gbp0}} a night against {{o.martingale.d.L.avgStaked|gbp0}}), and that is the whole of the difference between the two averages. Per £100 staked both pay the house edge."
  - q: "What does a low table maximum do to Labouchere?"
    a: "It caps the plan from the first spin. With a £50 maximum the opening stake is already at the limit, so no later stake can go above it. The limit cut a stake in {{s.m50.cutByTable|pct1}} of the simulated nights, nights lasted {{s.m50.L.avgSpins|int}} spins on average instead of {{d.L.avgSpins|int}}, and the plan {{s.m50|outcome}}."
---
assert Math.abs(stake["50"] - 23.67) < 0.3
assert Object.values(o).every((x) => x.d.L.avgSpins >= d.L.avgSpins)
assert Math.round(d.L.avgSpins) === 7
assert d.stakePerSpin > 70 && d.stakePerSpin < 90
assert d.bustWasAhead < o.martingale.d.bustWasAhead - 20
assert d.L.target > o.martingale.d.L.target && d.L.target - o.martingale.d.L.target < 0.4
assert corner.L.bust > 45 && corner.L.target > 50 && corner.median > 0 && corner.medianKnifeEdge === true
assert nt.bust > 85 && !nt.L.exact
assert simOnlyCount === 7
assert s.m50.cutByTable > 70

## rule

The Lab's Labouchere starts from the line 1-2-3-4, in units of £10. The stake is the first number plus the last. A win crosses both of them off; a loss writes the stake just lost on the end of the line. When one number is left, that number is the stake, and when the line is empty the plan starts again from 1-2-3-4. If the stake is more than the table maximum or the money left, the Lab stakes the smaller amount and writes down what was really staked. The night ends at £100 ahead, at nothing, or after 200 spins.

## notes

**One finished line is the whole night.** The line 1-2-3-4 adds up to ten units, and at £10 a unit that is £100: the target. So this plan does not work towards the target over many small series. The first line it clears ends the night. Two wins in a row do it, staking £50 each time, and {{stake.50|pct1}} of the simulated nights went exactly that way, never placing a bigger stake than the first.

**That is why the nights are so short.** A Labouchere night on this setting lasts {{d.L.avgSpins|fixed1}} spins on average, fewer than any other system in the record. It still stakes {{d.L.avgStaked|gbp0}} a night, because the stakes are large from the first spin: about {{d.stakePerSpin|gbp0}} a spin on average, against £10 for flat betting.

**Every loss makes the line longer and the next stake bigger.** A win crosses off two numbers and a loss adds one, so the plan can take roughly two losses for every win and still finish the line. It fails when losses come faster than that for long enough that the stake outgrows the £500. In {{d.cutByMoney|pct1}} of the simulated nights a stake had to be cut to the money left. Over every night, the plan {{d|outcome}}.

**Losing nights are less likely to have been ahead first.** Of the Labouchere nights that lost the bankroll, {{d.bustWasAhead|pct1}} had been ahead at some point. For Martingale the figure is {{o.martingale.d.bustWasAhead|pct1}}. A single win puts a Martingale night back in front, as long as its stake has not been cut. Labouchere can need more than one. After two opening losses, of £50 and £60, it is £110 down, and a win on the next stake, £70, still leaves it £40 down.

**On long odds the nights split almost in half.** Put the same line on a corner, four numbers paying 8 to 1, and a single win pays eight times its stake. There the plan {{s.corner|outcome}}. The simulated nights that ended in profit finished {{s.corner.aheadMean|gbp0}} ahead on average, and the average over all nights is still {{s.corner.L.mean|result}}. With the lost-bankroll share that close to a half, the middle night is not a steady figure: it was {{s.corner.median|result}} in this sample, and would be the whole £500 down if a little over half the nights were lost.

**With no target, the line keeps restarting until it breaks.** Told to play all 200 spins, the plan clears line after line, £100 at a time, and each new line is another chance of the run it cannot pay for. On that setting it {{nt|lostOutcome}}.

**Some of this page rests on simulation alone.** {{simOnlyCount|Word}} of Labouchere's 25 settings are too large to work out exactly, because the line can take too many shapes over a long night. The no-target rows, the £2,000 bankroll and the French wheel are among them. They are marked simulation only in the tables, and they rest on the simulated nights and the house-edge check described in the method.
