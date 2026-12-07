---
title: The Paroli System Explained: Double After a Win, Reset After Three, and the Odds of Getting There
slug: paroli-system-explained
description: How Paroli works on roulette, the 11.5% chance of three wins in a row, the one-unit cost of a failed cycle, and why it costs the same as flat betting.
query: paroli betting system
type: guide
published: 2026-12-07
modified: 2026-12-07
related: [martingale-roulette-explained, dalembert-system-explained, james-bond-roulette-strategy, how-to-set-a-roulette-bankroll, systems-lab]
sources:
  - title: Long-term behaviour of casino games (arXiv 2512.20818)
    url: https://arxiv.org/abs/2512.20818
  - title: GambleAware, safer gambling information
    url: https://www.begambleaware.org
faq:
  - q: How does the Paroli system work?
    a: Bet one unit on an even-money chance. After a win, let it ride so the stake doubles. After three wins in a row, take the profit of seven units and start again. After any loss, go back to one unit.
  - q: What are the odds of three wins in a row in roulette?
    a: On a single-zero wheel each even-money win is 18 in 37, so three in a row is (18/37) cubed, 11.5%, roughly one cycle in nine.
  - q: Is Paroli a good system?
    a: It is the safest-feeling of the classics because the most you can lose on any cycle is one unit of your own money. It still loses 2.70% of everything staked over the long run, which the maths on this page shows.
---
Paroli is Martingale turned upside down. Instead of doubling after a loss to chase your money back, you double after a win, with the casino's money, and reset after three wins in a row or any loss. The most you can lose on a cycle is one unit, and a completed cycle pays seven. It is low-stress and it is popular for that reason. It is also, cycle for cycle, a 2.70% loser: a completed cycle is worth seven units and happens 11.5% of the time, which is not quite often enough to pay for the one-unit losses in between.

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

Expected total staked per cycle: the first bet is always placed (1 unit), the second is placed 48.65% of the time (2 units) and the third 23.67% of the time (4 units): 1 + 0.973 + 0.947 = 2.92 units.

Expected loss per unit staked = 0.079 / 2.92 = 0.027, which is 2.70%. The house edge, exactly, which is what a 2025 paper in the sources proves for every staking plan: profit over total staked converges to the edge.

## What a session feels like

Say 100 cycles at £5 a unit, which is about 175 spins. You expect around 11 or 12 completed cycles worth £35 each, about £400, against 88 or 89 failed cycles at £5 each, about £440. Net about £40 down, with a good deal of variation: 15 completed cycles is a £180 profit, 8 is a £180 loss. The swings come in £35 steps on the upside and £5 steps on the downside, which is why Paroli sessions feel like a slow drip punctuated by nice moments.

Compare Martingale at the same unit: a drip of £5 wins punctuated by a £1,275 crash. Same expectation, mirror-image shape. The Systems Lab histogram for Paroli has a thick cluster slightly below flat and a short tail to the right; Martingale's is the reverse.

## Variants

- **Two-win Paroli.** Reset after two wins: 23.7% chance of success per cycle, +3 units when it comes, -1 otherwise. Expected result per cycle: (0.237 × 3) - 0.763 = -0.053 units on 1.97 units staked, still 2.70%.
- **Four-win Paroli.** 5.6% chance, +15 units. Rarer, bigger.
- **1-3-2-6.** A cousin that bets 1, 3, 2 then 6 units across four wins, banking some profit on the way. Spingala's coach runs it alongside Paroli.

## Paroli on a double-zero wheel and at a French table

The arithmetic scales with the wheel. On an American table an even-money bet wins 18 times in 38, so three in a row is (18/38) cubed, 10.6%, and the expected result per cycle is (0.106 × 7) - 0.894 = -0.152 units on about 2.89 units staked: 5.26%. At a French table with la partage the zero costs only half a unit on the even-money bets, and the edge on the cycle comes down to 1.35%. Paroli does not change the price of the table you sit at, so sit at the cheapest one.

## Paroli with a stop-win

Because every failed cycle costs exactly one unit, a Paroli session has a natural budget: 40 cycles from a £5 unit cannot cost more than £200 in failed cycles, and in practice costs less because some cycles complete. Pairing that with a stop-win, say leaving after two completed cycles in a session, gives a plan whose worst case and best case are both known before the first spin. The expected result is still 2.70% of what you stake, but the session has edges, and that is the part most systems lack.

## Where it sits among the systems

| System | Worst case per cycle | Best case per cycle | Chance of the best case |
| --- | --- | --- | --- |
| Paroli (three wins) | -1 unit | +7 units | 11.5% |
| 1-3-2-6 | -1 unit (first bet) | +12 units | 5.6% |
| Flat betting | -1 unit | +1 unit | 48.6% |
| Martingale (eight doubles) | -255 units | +1 unit | 99.5% |

Read the table as four ways of cutting the same cake. Paroli puts the big number on the winning side and keeps the losing side small and frequent. Martingale does the opposite. Flat betting has no big number at all. Spingala's lab draws the histogram for each with your own unit, and the practice table's coach runs all four so you can feel the difference before you decide which you prefer.

## The honest summary

Paroli is the system for people who want to know their worst case before every spin and are happy to wait for the good runs. It never asks you to place a frightening bet, and the good cycles come about one in nine. It does not change what the evening costs on average. The Learn tab lesson on Paroli has a demo you tap through, the practice table's coach will run it for you with play money, and the lab will show you a thousand Paroli nights next to a thousand flat-betting nights so the trade is clear.
