---
title: The d'Alembert System Explained: One Unit Up After a Loss, One Down After a Win, and Why It Drifts
slug: dalembert-system-explained
description: How d'Alembert works on even-money roulette bets, the arithmetic that makes equal wins and losses profitable, and why the zero turns that into a slow slide.
query: d'alembert roulette system
type: guide
published: 2026-12-07
modified: 2026-12-07
related: [martingale-roulette-explained, fibonacci-roulette-system, paroli-system-explained, what-is-the-house-edge-in-roulette, systems-lab]
sources:
  - title: Long-term behaviour of casino games (arXiv 2512.20818)
    url: https://arxiv.org/abs/2512.20818
  - title: GambleAware, safer gambling information
    url: https://www.begambleaware.org
faq:
  - q: Does the d'Alembert system work?
    a: It wins whenever a stretch of play has as many wins as losses, which feels like it should be half the time. Because of the zero, losses outnumber wins by about 19 to 18, so stakes drift upwards and the long-run result is the house edge on everything staked.
  - q: Is d'Alembert safer than Martingale?
    a: Much. Stakes rise by one unit rather than doubling, so a ten-loss run from a £5 unit takes the stake to £55 rather than £5,120. The cost is that recovery is slow, and a long bad patch can leave you betting large units for a long time.
  - q: What is the reverse d'Alembert?
    a: The Contra d'Alembert: one unit up after a win, one down after a loss. It rides winning streaks and gives back during losing ones. Same expectation, opposite shape.
---
The d'Alembert is the gentlest of the classic progressions: bet one unit on an even-money chance, add a unit after a loss, take one away after a win. The idea is that wins and losses roughly alternate, and when a run of play has as many wins as losses you are ahead by one unit per win. The flaw is the green zero. On a single-zero wheel you lose 19 times for every 18 wins, so over time the stakes creep up rather than settle, and the slow slide is exactly the 2.70% house edge on everything you put down.

## The rule

1. Choose a unit, say £5, and an even-money bet: red, black, odd, even, low or high.
2. After a loss, raise the next stake by one unit.
3. After a win, lower the next stake by one unit, never below one unit.

That is the whole system. No doubling, no lists.

## Why equal wins and losses pay a unit each

Suppose you lose twice then win twice from a £5 unit.

| Spin | Stake | Result | Running total |
| --- | --- | --- | --- |
| 1 | £5 | lose | -£5 |
| 2 | £10 | lose | -£15 |
| 3 | £15 | win | £0 |
| 4 | £10 | win | +£10 |

Two wins, two losses, £10 up: one unit per win. This holds in general. Each loss raises the stake by a unit, each win lowers it, so every win is placed at a stake one unit higher than the loss it is paired with. Pair them off and each pair nets one unit.

## Why the pairs do not come out even

On a single-zero wheel an even-money bet wins 18 times in 37 and loses 19, because zero is neither red nor black. Over 370 spins you expect 180 wins and 190 losses: ten more losses than wins. Each unpaired loss leaves the stake a unit higher than it started.

So the sequence does not settle. It drifts upward at roughly one unit per 37 spins on average, and the stakes being placed get larger as the session goes on. The money lost on those ten extra losses, at the elevated stakes they are placed at, is the house edge. A 2025 paper in the sources shows this for every staking plan: profit divided by total staked converges to the house edge, and d'Alembert is no exception.

## A session in numbers

Take 100 spins from a £5 unit. On a typical night you will see around 49 wins and 51 losses. Two or three more losses than wins means the stake ends two or three units higher than it started, and the net result is close to the number of wins minus the number of extra losses times the average stake. Most sessions land within £50 of flat. What the average hides:

- A bad patch of eight losses in ten spins takes the stake from £5 to £35 and the balance down about £140. It then takes eight net wins at those raised stakes to get back, which is slower than it sounds because wins also lower the stake.
- The expected cost over the 100 spins is 2.70% of the total staked. With stakes averaging perhaps £12 across the night, that is about £32.

The Systems Lab will give you the histogram for your own unit and bankroll; d'Alembert's shape is a wide, fairly symmetrical spread with a slight lean to the losing side and a long tail where a bad patch pushed the stakes high.

## Comparing the progressions

| System | After a loss | After a win | Ten-loss run from £5 |
| --- | --- | --- | --- |
| Flat | same | same | stake £5, down £50 |
| d'Alembert | +1 unit | -1 unit | stake £55, down £275 |
| Fibonacci | next in 1, 1, 2, 3, 5, 8 ... | back two steps | stake £445, down £715 |
| Martingale | double | reset | stake £5,120, down £5,115 |

d'Alembert is the slowest to climb, which is its appeal and its limit: it will not bust you in one bad run the way Martingale can, and it will not recover a bad run quickly either.

## Variants

- **Contra d'Alembert.** Raise after a win, lower after a loss. Rides streaks, gives back on reversals. Same expectation.
- **Fractional steps.** Half-unit steps instead of whole units, for a flatter ride still.
- **With a stop.** Cap the stake at, say, six units and reset. This limits the tail and is the honest way to play it if you must.

## The honest summary

d'Alembert is a comfortable way to bet even money: small steps, no cliff edge, sessions that feel balanced. It changes the shape of the swings and nothing else. Spingala's Learn tab has the two-minute lesson with a demo of the stake moving up and down, the practice table's coach will call each d'Alembert stake for you with play money, and the Systems Lab shows what a thousand d'Alembert nights look like against flat betting. The average of those nights is the house edge. The spread is what you are choosing.
