---
title: The d'Alembert System Explained: One Unit Up After a Loss, One Down After a Win, and Why It Drifts
slug: dalembert-system-explained
description: How d'Alembert works on even-money roulette bets, the exact formula for any session's result, and why the zero turns it into a slow slide.
query: d'alembert roulette system
type: guide
published: 2026-12-13
modified: 2026-12-13
related: [martingale-roulette-explained, fibonacci-roulette-system, paroli-system-explained, how-to-set-a-roulette-bankroll, systems-lab]
sources:
  - title: Long-term behaviour of casino games (arXiv 2512.20818)
    url: https://arxiv.org/abs/2512.20818
  - title: GambleAware, safer gambling information
    url: https://www.begambleaware.org
faq:
  - q: Does the d'Alembert system work?
    a: It wins when a session has roughly as many wins as losses and the stake has not climbed far, which feels like it should happen half the time. Because of the zero, losses outnumber wins by about 19 to 18, so stakes drift upwards and the long-run result is the house edge on everything staked.
  - q: Do equal wins and losses always make a profit with d'Alembert?
    a: Not quite. They do if the stake never sits at the one-unit floor. With the floor, a win at one unit leaves the stake at one unit, so a win then a loss nets nothing. The exact result is unit times wins, minus unit times d(d+1)/2, where d is how many units the final stake sits above the starting unit.
  - q: Is d'Alembert safer than Martingale?
    a: Much. Stakes rise by one unit rather than doubling, so a ten-loss run from a £5 unit takes the next stake to £55 rather than £5,120. The cost is that recovery is slow, and a long bad patch leaves you betting large stakes for a long time.
  - q: What is the reverse d'Alembert?
    a: The Contra d'Alembert raises the stake one unit after a win and lowers it one unit after a loss. It rides winning streaks and gives back during losing ones. Same long-run cost, opposite shape.
---
The d'Alembert is the gentlest of the classic progressions: bet one unit on an even-money chance, add a unit after a loss, take one away after a win, never going below one unit. Any session's result comes from one formula: your unit times the number of wins, minus a penalty that grows with the square of how far the stake has climbed. On a single-zero wheel you lose 19 spins for every 18 you win, so the stake tends to climb, and over time the slide is the 2.70% house edge on everything you put down.

## The rule

1. Choose a unit, say £5, and an even-money bet: red, black, odd, even, low or high.
2. After a loss, raise the next stake by one unit.
3. After a win, lower the next stake by one unit, but never below one unit.

That is the whole system. No doubling, no lists, nothing to write down.

## Why equal wins and losses usually pay a unit each

Lose twice then win twice from a £5 unit:

| Spin | Stake | Result | Running total |
| --- | --- | --- | --- |
| 1 | £5 | lose | -£5 |
| 2 | £10 | lose | -£15 |
| 3 | £15 | win | £0 |
| 4 | £10 | win | +£10 |

Two wins, two losses, £10 up: one unit per win. Each loss raises the stake by a unit, so the win that cancels it is placed one unit higher, and each pair nets one unit.

Guides disagree on whether this always holds. It does not, because of the floor. Win then lose from the start and the stake stays at £5 after the win (it cannot drop to zero), so you win £5, lose £5, and finish level with one win and one loss behind you.

## The exact formula for any session

Call the unit u, the number of wins W, and let d be how many units your final stake sits above the starting unit. Then, whatever order the spins came in and whether or not the floor was hit:

**Result = u × W − u × d(d+1)/2**

We checked this against 200,000 simulated sessions of random lengths and it matched every one. In the table above, W is 2 and the stake ends back at £5, so d is 0 and the result is £10. A few more at £5 a unit:

| Session | Wins | Final stake | d | Result |
| --- | --- | --- | --- | --- |
| Eight straight losses | 0 | £45 | 8 | -£180 |
| 100 spins, 46 wins, stake ends £45 | 46 | £45 | 8 | +£50 |
| 100 spins, 45 wins, stake ends £55 | 45 | £55 | 10 | -£50 |
| 100 spins, 40 wins, stake ends £105 | 40 | £105 | 20 | -£850 |

The first part grows in a straight line with the wins you collect. The penalty grows with the square of how far the stake has climbed. That is the whole character of the system: it pays a steady unit per win while the stake stays near the bottom, and it hurts quickly once a bad patch has pushed the stake up. Twenty units of climb costs 210 units, which at £5 is £1,050 of penalty.

## Why the stake drifts up

On a single-zero wheel an even-money bet wins 18 times in 37 and loses 19, because zero is neither red nor black. Over 370 spins you expect 180 wins and 190 losses: ten more losses than wins. Each extra loss leaves the stake a unit higher, so d tends to grow by about one unit every 37 spins, and the penalty with it.

The formula does not let you escape the house edge. A paper on the long-run behaviour of casino games in the sources shows that for any staking plan, profit divided by total staked converges to the house edge, and d'Alembert is no exception. Over a long run you lose about 2.70% of everything you stake on a single-zero wheel, 5.26% on a double-zero wheel, and 1.35% on even-money bets at a French table with la partage. Because d'Alembert's stakes rise during bad patches, the total staked, and so the cost, rises with them.

## How it compares with the other progressions

| System | After a loss | After a win | Ten losses in a row from £5 |
| --- | --- | --- | --- |
| Flat | same | same | next stake £5, down £50 |
| d'Alembert | +1 unit | -1 unit | next stake £55, down £275 |
| [Fibonacci](/guides/fibonacci-roulette-system/) | one step along 1, 1, 2, 3, 5, 8 | back two steps | next stake £445, down £715 |
| [Martingale](/guides/martingale-roulette-explained/) | double | reset | next stake £5,120, down £5,115 |

The chance of ten straight losses on an even-money bet is 0.13%, so the last column is rare for every system. The difference is what a merely bad night looks like. d'Alembert is the slowest to climb, which is its appeal and its limit: it will not bust you in one run the way Martingale can, and it will not recover a bad run quickly either, because each win also lowers the stake.

## Variants

- **Contra d'Alembert.** Raise after a win, lower after a loss. Rides streaks, gives back on reversals. Same long-run cost.
- **Fractional steps.** Half-unit steps instead of whole units, for a flatter ride still.
- **With a cap.** Stop raising at, say, six units, or end the session when the stake reaches it. The formula shows why this helps: capping d caps the penalty. It is the honest way to play it if you play it at all, and it pairs naturally with a stop-loss from a [bankroll plan](/guides/how-to-set-a-roulette-bankroll/).

## The honest summary

d'Alembert is a comfortable way to bet even money: small steps, no cliff edge, sessions that feel balanced. It changes the shape of the swings and nothing else. Most of its bad nights come from the square term: once the stake has climbed, the cost of being wrong rises faster than the reward for being right.

Spingala labels d'Alembert "Medium" risk, between Paroli at low and Fibonacci and Labouchere at high. Its Learn tab has a two-minute d'Alembert lesson with a demo and a short quiz, and the practice table's coach will call each d'Alembert stake for you with £100 of play money. The [Systems Lab](/features/systems-lab/) runs d'Alembert for thousands of sessions with your unit, bankroll, table maximum and target, and reports how often a session hit its target, went bust or survived, with the median and worst results. Running every system in the Lab is part of Spingala Pro (£4.99 a month after a 7-day free trial); the lesson and the practice table are free.
