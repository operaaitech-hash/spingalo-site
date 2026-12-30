---
title: "Fibonacci Roulette System: How It Works, When It Busts"
slug: fibonacci-roulette-system
description: "Fibonacci roulette: stake 1, 1, 2, 3, 5, 8 units, one step up after a loss, two back after a win. From £500 at £5, 63% end 200 spins ahead and 32% go bust."
query: fibonacci roulette
type: guide
published: 2026-12-11
modified: 2026-12-22
related: [martingale-roulette-explained, dalembert-system-explained, labouchere-system-explained, oscars-grind-roulette-system, roulette-table-limits-explained, how-to-set-a-roulette-bankroll, systems-lab]
sources:
  - title: Long-term behaviour of casino games (arXiv 2512.20818)
    url: https://arxiv.org/abs/2512.20818
  - title: MacTutor History of Mathematics, Leonardo Pisano Fibonacci (University of St Andrews)
    url: https://mathshistory.st-andrews.ac.uk/Biographies/Fibonacci/
  - title: GambleAware, safer gambling information
    url: https://www.begambleaware.org
howto:
  - Write out the sequence 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89 and pick a unit, such as £5.
  - Bet one unit on an even-money chance such as red, black, odd, even, low or high.
  - After a loss, move one step along the sequence and stake that many units.
  - After a win, move two steps back, or to the start if you are within two steps of it.
  - A win on the very first step puts you one unit up on the cycle; start again from there.
faq:
  - q: How does the Fibonacci roulette system work?
    a: Stakes follow the sequence 1, 1, 2, 3, 5, 8, 13, 21, 34 units on an even-money bet. After a loss you move one step forward; after a win you move two steps back. A win that brings you back to the start leaves you level with where the run began, and each win on the very first step adds one unit.
  - q: What is the Fibonacci sequence in roulette?
    a: It is the list 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, where each number is the sum of the two before it, used as stake sizes in units. The sequence comes from a rabbit-breeding puzzle in Leonardo of Pisa's book Liber abaci (1202); it has nothing to do with the wheel, and it does not predict anything.
  - q: Does the Fibonacci roulette system actually work?
    a: As a staking rule, it does what it says: from a £500 bankroll at £5 a unit, about 63% of 200-spin sessions finish ahead. It does not beat the wheel. The other 32% lose the whole £500, and on average the system loses 2.70% of everything staked, the same as flat betting.
  - q: Is Fibonacci better than Martingale?
    a: It climbs more slowly, so after ten straight losses the next stake is 89 units rather than 1,024, and it survives longer before a table limit. In return a single win does not recover a losing run; it takes several. The long-run cost is identical: the house edge on everything staked.
  - q: How much bankroll do I need for the Fibonacci system?
    a: More than most people expect. At £5 a unit on a European wheel over 200 spins, a £500 bankroll is lost in 32% of sessions, £1,000 in 19% and £2,000 in 10%. Any bankroll can be lost; a bigger one only makes it rarer and more expensive when it happens.
  - q: Does Fibonacci work on American roulette?
    a: It works the same way and costs twice as much. With the extra 00 pocket, 200 spins at £5 from £500 finish ahead 54% of the time, go bust 39% of the time and lose about £117 on average, 5.26% of what is staked.
  - q: Why two steps back after a win?
    a: Because each Fibonacci number is the sum of the two before it. A win at one step pays back the losses at the two steps before it exactly, so those two are cleared and you drop back to where they began.
---
The Fibonacci roulette system stakes 1, 1, 2, 3, 5, 8, 13 units on an even-money bet: one step along the sequence after a loss, two steps back after a win. Clearing a losing run brings you back level, and each win on the first step adds one unit. It climbs more slowly than Martingale and loses the same 2.70% of everything staked.

In numbers: from a £500 bankroll at £5 a unit on a single-zero wheel, 63% of 200-spin sessions finish ahead, usually by about £130, and 32% lose the whole £500. Across all of them the average is about £59 lost on £2,175 staked. After ten straight losses the next stake is 89 units, where Martingale's would be 1,024, and that gentler climb is why people choose it. The price is that one win no longer repairs a run; it takes a string of wins, at large stakes, to get back to the start.

## The rule

1. Write out the sequence: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89. Each number is the sum of the two before it.
2. Start at the first 1 and bet one unit on an even-money chance.
3. After a loss, move one step to the right and bet that many units.
4. After a win, move two steps to the left (or to the start if you are within two of it) and bet that.
5. A win on the very first step puts you one unit up. A win further along that brings you back to the start only puts you back level, so carry on from the first step.

This is the rule Spingala's practice-table coach and Systems Lab use, step for step.

## Why two steps back works, and where the profit comes from

At any step the stake equals the sum of the two previous stakes. So if you have just lost those two and then win this one, the win pays for exactly those two losses. Cross them off and you are back where they started.

A worked run from a £5 unit, with the stake moving along the sequence:

| Spin | Sequence value | Stake | Result | Running total |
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

Five losses, then three wins to climb back to level at the start, and a fourth win, on the first step, for the one unit of profit. That detail is easy to miss and some guides get it wrong: getting back to the start of the sequence is not a profit in itself. Every time you stand at the start, you are up by exactly as many units as you have won on the first step. Compare Martingale, where a single win after five losses would have put you one unit ahead at once, at the cost of a £160 sixth stake instead of £40.

How long that takes, from 2,000,000 simulated cycles on a single-zero wheel (a cycle here runs from the first step to the next win on the first step):

| A cycle is over within | Share of cycles |
| --- | --- |
| 1 spin | 49% |
| 3 spins | 61% |
| 10 spins | 84% |
| 20 spins | 94% |
| 50 spins | 99.4% |

Most cycles are short. The ones that are not are the problem: about 1 cycle in 11 goes 10 units down before it finishes, 1 in 42 goes 50 units down, and 1 in 102 goes 100 units down, which at £5 a unit is a £500 bankroll.

## The arithmetic of a losing run

The sum of the first n Fibonacci numbers is the (n+2)th number minus one. So after a run of n losses:

| Losses in a row | Next stake (units) | Total lost (units) | At £5 a unit |
| --- | --- | --- | --- |
| 4 | 5 | 7 | £35 down, next bet £25 |
| 6 | 13 | 20 | £100 down, next bet £65 |
| 8 | 34 | 54 | £270 down, next bet £170 |
| 10 | 89 | 143 | £715 down, next bet £445 |
| 12 | 233 | 376 | £1,880 down, next bet £1,165 |

A ten-loss run costs £715 and the recovery needs a £445 stake. A £1,000 [table limit](/guides/roulette-table-limits-explained/) stops Fibonacci at the thirteenth stake (£1,165), so twelve straight losses is the clean bust. The chance of twelve losses in a row on red is 0.5135^12 = 0.034% (0.5135 is 19 losing pockets out of 37; [roulette odds for every bet](/guides/roulette-odds-and-payouts-table/) gives the same figure for each bet on the table), against 0.48% for the eight losses that bust a £5 Martingale at the same limit, and the Fibonacci bust costs £1,880 rather than £1,275. But twelve in a row is not the only way down. After a bad run you are placing stakes of £65 to £445 for a long stretch while you climb back, and a second bad run during that stretch can reach the limit or the bottom of the bankroll without twelve straight losses ever happening.

## What a session looks like

The table below is the whole picture for a £5 unit, a £500 bankroll and a £1,000 table maximum on a European wheel, playing until the spins run out or the money does. The figures for 20 to 200 spins are exact, worked out over every possible sequence of results; the 500 and 1,000 spin rows come from 400,000 simulated sessions each, and the simulation matches the exact figures to within 0.1 of a point where both exist.

| Spins | Finish ahead | Lose the whole £500 | Average result | Average staked |
| --- | --- | --- | --- | --- |
| 20 | 70% | 1.7% | £5.50 down | £204 |
| 50 | 79% | 7.8% | £16 down | £577 |
| 100 | 74% | 17% | £31 down | £1,156 |
| 200 | 63% | 32% | £59 down | £2,175 |
| 500 | 41% | 58% | £120 down | £4,471 |
| 1,000 | 24% | 76% | £187 down | £6,923 |

Divide each average loss by the average staked and you get 2.70% on every row. The system changes the shape of the night, many small wins and an occasional total loss, and not its price. For comparison, flat £5 bets for 200 spins stake £1,000, lose £27 on average, finish ahead about a third of the time and never go bust.

At these settings the bankroll, not the table limit, is what ends a bad night: nine losses in a row from the start cost £440 and leave £60 against a tenth stake of £275. Running the same sessions under a £500 table maximum gives the same figures. A bigger bankroll makes the bust rarer but dearer (400,000 simulated sessions for each row):

| Bankroll (£5 unit, 200 spins) | Finish ahead | Lose the lot | Average result |
| --- | --- | --- | --- |
| £250 | 48% | 50% | £44 down |
| £500 | 63% | 32% | £59 down |
| £1,000 | 76% | 19% | £74 down |
| £2,000 | 85% | 10% | £89 down |

On an American double-zero wheel the same 200 spins from £500 finish ahead 54% of the time, lose the lot 39% of the time and cost about £117 on average, 5.26% of what is staked. If you play Fibonacci at all, play it on a single-zero wheel; the [European vs American odds guide](/guides/european-vs-american-roulette-odds/) covers why.

## What the long run looks like

Each completed cycle is worth one unit. Cycles are short when wins come early and very long when they do not. Over a session, the net result is cycles completed minus the cost of any run that is cut off at the table limit or the bottom of the bankroll. Average over enough sessions and the result is the house edge on total stakes: a 2025 paper in the sources shows that profit over total staked converges to the house edge for every staking strategy, and Fibonacci stakes a lot during its recoveries.

That is why Spingala labels Fibonacci "High" risk, alongside [Labouchere](/guides/labouchere-system-explained/), with [d'Alembert](/guides/dalembert-system-explained/) and [Oscar's Grind](/guides/oscars-grind-roulette-system/) at medium, the [1-3-2-6 betting system](/guides/1-3-2-6-betting-system/) at low and Martingale at very high. The label is about the size and frequency of the bad nights, not the price, which is the same for all of them.

## Where the name comes from

The sequence is named after Leonardo of Pisa, known as Fibonacci, whose book Liber abaci (1202) set a puzzle about how many pairs of rabbits one pair produces in a year; the answer grows as 1, 1, 2, 3, 5, 8, 13, each month adding the two before. The University of St Andrews' MacTutor biography in the sources tells the story. The numbers turn up all over mathematics, which gives the system an air of science it has not earned: the wheel does not know the sequence exists, and every spin is still 18 chances in 37 on red.

## Variants

- **Start higher.** Some players begin at 2 or 3 in the sequence so that an early win pays more. The run then costs more from the start.
- **Reset on any win.** Some guides go back to the start after every win rather than two steps. Losing runs then rarely get cleared: one win after a long run leaves most of the loss on the books, and the one-unit cycle profit is no longer guaranteed.
- **Reverse Fibonacci.** Forward after a win, back after a loss. Rides winning streaks, same expectation.

## The honest summary

So does the Fibonacci system work? It does what it says: about half of all cycles end on the first spin and six in ten within three, each one unit up, and the climb is gentler than Martingale's. It does not make roulette a winning game, and no staking plan does, because the price is 2.70% of everything staked whatever order the stakes come in. Before you try it with real money, decide [how much to bet on roulette](/guides/how-to-set-a-roulette-bankroll/) as a whole, and treat that bankroll as money that may be gone by the end of the night, because a third of the time at £5 from £500 it is.

Spingala's Learn tab has a three-minute Fibonacci lesson with a demo and a short quiz, and the practice table's coach will call each Fibonacci stake for you with £100 of play money. The [Systems Lab](/features/systems-lab/) runs the system for thousands of sessions with your unit, bankroll and table maximum, and reports how often a session hit its target, went bust or survived, plus the median and worst results; it stops a session at your target, so its figures will not match the tables above to the pound. Running every system in the Lab is part of Spingala Pro (£4.99 a month after a 7-day free trial); the lesson and the practice table are free.
