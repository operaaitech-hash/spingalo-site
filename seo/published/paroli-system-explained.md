---
title: The Paroli System Explained: Double After a Win, Reset After Three, and the Odds of Getting There
slug: paroli-system-explained
description: How Paroli works on roulette, the 11.5% chance of three wins in a row, the one-unit cost of a failed cycle, and why it costs the same as flat betting.
query: paroli betting system
type: guide
published: 2026-12-13
modified: 2026-12-13
related: [martingale-roulette-explained, dalembert-system-explained, labouchere-system-explained, how-to-set-a-roulette-bankroll, systems-lab]
sources:
  - title: Long-term behaviour of casino games (arXiv 2512.20818)
    url: https://arxiv.org/abs/2512.20818
  - title: GambleAware, safer gambling information
    url: https://www.begambleaware.org
faq:
  - q: How does the Paroli system work?
    a: Bet one unit on an even-money chance. After a win, let it ride so the stake doubles. After three wins in a row, take the profit of seven units and start again. After any loss, go back to one unit.
  - q: What are the odds of three wins in a row in roulette?
    a: On a single-zero wheel each even-money bet wins 18 times in 37, so three in a row is (18/37) cubed, 11.5%, roughly one cycle in nine. On a double-zero wheel it is 10.6%.
  - q: Is Paroli a good system?
    a: It is the calmest of the classics because the most you can lose on any cycle is one unit of your own money. It still loses 2.70% of everything staked over the long run on a single-zero wheel, which the arithmetic on this page shows.
  - q: How often does a Paroli session finish ahead?
    a: Over 100 cycles at a single-zero wheel you need 13 or more completed cycles to be in profit. The chance of that is about 36%, so roughly one session in three finishes up and two in three finish down.
---
Paroli is Martingale turned upside down. Instead of doubling after a loss to chase your money back, you double after a win, betting money you have just won, and reset after three wins in a row or any loss. The most you can lose on a cycle is one unit, and a completed cycle pays seven. It is also, cycle for cycle, a 2.70% loser: three wins in a row happen 11.5% of the time on a single-zero wheel, which is not quite often enough to pay for the one-unit losses in between.

## The rule

1. Bet one unit on red, black, odd, even, low or high.
2. If it wins, bet two units (your unit plus the one you just won).
3. If that wins, bet four units.
4. If that wins, take the eight units off the table. You are seven units up on the cycle. Start again at one.
5. If any bet in the cycle loses, go back to one unit.

## The four ways a cycle can end

| Outcome | Spins | Net result |
| --- | --- | --- |
| Lose the first bet | L | -1 unit |
| Win, then lose | W L | +1 - 2 = -1 unit |
| Win, win, then lose | W W L | +1 + 2 - 4 = -1 unit |
| Win, win, win | W W W | +1 + 2 + 4 = +7 units |

Every losing cycle costs exactly one unit, which is the appeal. The question is how often the winning cycle comes round.

## The arithmetic

An even-money bet on a single-zero wheel wins with probability 18/37 = 0.4865.

- Three wins in a row: 0.4865 × 0.4865 × 0.4865 = 0.1151, or 11.5%.
- Any other outcome: 88.5%.

Expected result per cycle = (0.1151 × 7) + (0.8849 × -1) = 0.806 - 0.885 = -0.079 units.

Expected total staked per cycle: the first bet is always placed (1 unit), the second 48.65% of the time (2 units) and the third 23.67% of the time (4 units): 1 + 0.973 + 0.947 = 2.92 units.

Expected loss per unit staked = 0.079 / 2.92 = 0.027, which is 2.70%. That is the house edge exactly, which is what a paper on the long-run behaviour of casino games shows for every staking plan: profit over total staked converges to the edge. Paroli rearranges when you win and lose. It does not change the price.

## What a session looks like

Take 100 cycles at £5 a unit. A cycle averages 1.72 spins, so that is about 172 spins. You expect about 11.5 completed cycles at £35 each, roughly £403, against about 88.5 failed cycles at £5 each, roughly £442. Net, about £40 down.

The spread around that is wide. Each completed cycle is worth £40 more than a failed one, so the result is £40 times the completed cycles, minus £500:

| Completed cycles out of 100 | Result |
| --- | --- |
| 8 | -£180 |
| 11 | -£60 |
| 13 | +£20 |
| 15 | +£100 |
| 17 | +£180 |

You need 13 or more completed cycles to finish ahead, and the chance of that is about 36%. So roughly one 100-cycle session in three ends up and two in three end down. The swings come in £35 steps on the way up and £5 steps on the way down, which is why Paroli feels like a slow drip broken by good moments.

[Martingale](/guides/martingale-roulette-explained/) at the same unit is the mirror image: a drip of £5 wins broken by the occasional £1,275 crash when eight losses in a row meet a £1,000 table limit.

## Variants

- **Two-win Paroli.** Reset after two wins: a 23.7% chance of success per cycle, +3 units when it comes, -1 otherwise. Expected result per cycle: (0.237 × 3) - 0.763 = -0.053 units on 1.97 units staked, still 2.70%.
- **Four-win Paroli.** A 5.6% chance per cycle, +15 units when it comes. Rarer, bigger, same price.
- **[1-3-2-6](/guides/1-3-2-6-betting-system/).** A cousin that bets 1, 3, 2 then 6 units, moving on only after a win, and banks part of the profit on the way. Losing the second bet costs two units, so its worst cycle is slightly worse than Paroli's. Spingala's coach runs it alongside Paroli.

## Paroli on a double-zero wheel and at a French table

The arithmetic follows the wheel. On an American table an even-money bet wins 18 times in 38, so three in a row is (18/38) cubed, 10.6%. The expected result per cycle is (0.106 × 7) - 0.894 = -0.150 units on about 2.84 units staked: 5.26%, double the European price. At a French table with la partage, a zero returns half the stake on even-money bets, and the cost comes down to 1.35% of everything staked. Paroli does not change the price of the table you sit at, so the [choice of wheel](/guides/european-vs-american-roulette-odds/) matters far more than the system.

## Paroli with a stop-win

Because every failed cycle costs exactly one unit, a Paroli session has a natural budget: 40 cycles from a £5 unit cannot cost more than £200 in failed cycles, and in practice costs less because some cycles complete. Pair that with a stop-win, say leaving after two completed cycles, and you have a plan whose worst case and best case are both known before the first spin. The expected result is still 2.70% of what you stake, but the session has edges, which most systems lack. The [bankroll guide](/guides/how-to-set-a-roulette-bankroll/) covers setting both limits.

## Where it sits among the systems

| System | Worst case per cycle | Best case per cycle | Chance of the best case |
| --- | --- | --- | --- |
| Paroli (three wins) | -1 unit | +7 units | 11.5% |
| 1-3-2-6 | -2 units | +12 units | 5.6% |
| Flat betting | -1 unit | +1 unit | 48.6% |
| Martingale (eight doubles) | -255 units | +1 unit | 99.5% |

Read the table as four ways of cutting the same cake. Paroli puts the big number on the winning side and keeps the losing side small and frequent. Martingale does the opposite. Flat betting has no big number at all. Each one costs 2.70% of what you stake on a single-zero wheel. The [Fibonacci roulette system](/guides/fibonacci-roulette-system/) sits between Martingale and flat betting: it also raises the stake after a loss, but along 1, 1, 2, 3, 5, 8 rather than by doubling, so its crashes come later and are slower to repair.

## The honest summary

Paroli is the system for people who want to know their worst case before every spin and are happy to wait for the good runs. It never asks you to place a frightening bet, and the good cycles come about one in nine. It does not change what the evening costs on average.

Spingala labels Paroli "Low" risk, with flat betting and 1-3-2-6. Its Learn tab has a two-minute Paroli lesson with a demo and a short quiz, and the practice table's coach will call each Paroli stake for you with £100 of play money, as will the coach for flat, 1-3-2-6 and Martingale if you want to feel the difference. The [Systems Lab](/features/systems-lab/) runs Paroli for thousands of sessions with your unit, bankroll, table maximum and target, and reports how often a session hit its target, went bust or survived, with the median and worst results. Running every system in the Lab is part of Spingala Pro (£4.99 a month after a 7-day free trial); the lesson and the practice table are free.
