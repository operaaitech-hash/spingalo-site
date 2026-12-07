---
title: The Fibonacci Roulette System: How the Sequence Works, the Recovery Rule, and Where It Runs Out
slug: fibonacci-roulette-system
description: How Fibonacci staking works on even-money bets, the two-steps-back rule, a worked losing run, and why it costs the same as any other bet.
query: fibonacci roulette system
type: guide
published: 2026-12-07
modified: 2026-12-07
related: [martingale-roulette-explained, dalembert-system-explained, labouchere-system-explained, roulette-table-limits-explained, systems-lab]
sources:
  - title: Long-term behaviour of casino games (arXiv 2512.20818)
    url: https://arxiv.org/abs/2512.20818
  - title: GambleAware, safer gambling information
    url: https://www.begambleaware.org
faq:
  - q: How does the Fibonacci betting system work?
    a: Stakes follow the sequence 1, 1, 2, 3, 5, 8, 13, 21, 34. After a loss you move one step forward. After a win you move two steps back. A cycle is complete when you are back at the start, and it then shows a profit of one unit.
  - q: Is Fibonacci better than Martingale?
    a: It climbs more slowly, so it survives longer losing runs before hitting a table limit, and the bust is smaller. In return a single win does not recover the run; it takes several. The long-run cost is identical: the house edge on everything staked.
  - q: Why two steps back after a win?
    a: Because each Fibonacci number is the sum of the two before it. A win at step n pays back the losses at steps n-1 and n-2 exactly, so those two steps are cleared and you drop back to where they began.
---
Fibonacci staking runs the stakes along the sequence 1, 1, 2, 3, 5, 8, 13, 21, 34, 55: forward one step after a loss, back two after a win. It climbs more gently than Martingale, so a losing run of ten takes the stake to 89 units rather than 512, and that is why people choose it. The price is that one win no longer repairs the run; it takes a string of wins to get back to the start, and the stakes along the way are large. Over the long run it loses 2.70% of everything staked, like every other staking plan on a fair wheel.

## The rule

1. Write out the sequence: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89. Each number is the sum of the two before it.
2. Start at the first 1 and bet one unit on an even-money chance.
3. After a loss, move one step to the right and bet that many units.
4. After a win, move two steps to the left (or to the start if you are within two of it) and bet that.
5. When a win takes you back to the start, the cycle is over and you are one unit up.

## Why two steps back works

At any step the stake equals the sum of the two previous stakes. So if you have just lost those two and then win this one, the win pays for exactly those two losses. Cross them off and you are back where they started.

A worked run from a £5 unit, with the stake moving along the sequence:

| Spin | Position | Stake | Result | Running total |
| --- | --- | --- | --- | --- |
| 1 | 1 | £5 | lose | -£5 |
| 2 | 1 | £5 | lose | -£10 |
| 3 | 2 | £10 | lose | -£20 |
| 4 | 3 | £15 | lose | -£35 |
| 5 | 5 | £25 | lose | -£60 |
| 6 | 8 | £40 | win | -£20 |
| 7 | 3 | £15 | win | -£5 |
| 8 | 1 | £5 | win | £0 |
| 9 | 1 | £5 | win | +£5 |

Five losses, then four wins to finish one unit ahead. Compare Martingale, where a single win after five losses would have put you one unit ahead at once, at the cost of a £160 sixth stake instead of £40.

## The arithmetic of a losing run

The sum of the first n Fibonacci numbers is the (n+2)th number minus one. So after a run of n losses:

| Losses in a row | Next stake (units) | Total lost (units) | At £5 a unit |
| --- | --- | --- | --- |
| 4 | 5 | 7 | £35 down, next bet £25 |
| 6 | 13 | 20 | £100 down, next bet £65 |
| 8 | 34 | 54 | £270 down, next bet £170 |
| 10 | 89 | 143 | £715 down, next bet £445 |
| 12 | 233 | 376 | £1,880 down, next bet £1,165 |

A ten-loss run costs £715 and the recovery needs a £445 stake. A £1,000 table limit stops Fibonacci at the thirteenth stake (£1,165), so twelve losses is the bust, which from any given spin has a 0.5135^12 = 0.034% chance and starts about once every 6,000 spins. That is rarer than Martingale's eight-loss bust, and when it comes it costs £1,880 rather than £1,275. More important is the shape of the recovery: after a bad run you are placing £100 to £400 bets for a long stretch, and a second bad run during that stretch is what actually ends most Fibonacci sessions.

## What the long run looks like

Each completed cycle is worth one unit. Cycles are short when wins come early and very long when they do not. Over a session, the net result is cycles completed minus the cost of any cycle that is abandoned at the table limit or the bottom of the bankroll. Average over enough sessions and the result is the house edge on total stakes: a 2025 paper in the sources shows that profit over total staked converges to the house edge for every staking strategy, and Fibonacci stakes a lot during its recoveries.

In Spingala's Systems Lab, Fibonacci's histogram sits between d'Alembert and Martingale: more sessions end slightly up than flat betting, a thicker tail of sessions end well down, and the worst night is set by the bankroll rather than by one spin.

## Variants

- **Start higher.** Some players begin at 2 or 3 in the sequence so that an early win pays more. The run then costs more from the start.
- **Reset on any win.** Going back to the start after every win instead of two steps turns it into a capped Martingale with a gentler slope.
- **Reverse Fibonacci.** Forward after a win, back after a loss. Rides winning streaks, same expectation.

## The honest summary

Fibonacci is a slower Martingale with a longer memory. It suits people who want to avoid a sudden cliff and do not mind a long climb back. It does not suit anyone who thinks it changes the price, because it does not. The Learn tab's two-minute lesson walks the sequence with a demo, the practice table's coach will call each Fibonacci stake for you with play money, and the lab will run it a thousand times with your unit and limit before you try it with anything real.
