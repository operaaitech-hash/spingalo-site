---
title: What Is the House Edge in Roulette? The Arithmetic, Worked Out by Hand
slug: what-is-the-house-edge-in-roulette
description: Where the 2.70% house edge in European roulette comes from, why American roulette is 5.26%, why la partage halves it, and what the edge means for your money over an hour.
query: house edge roulette
type: guide
published: 2026-12-07
modified: 2026-12-07
related: [european-vs-american-roulette-odds, roulette-odds-and-payouts-table, best-roulette-bets-by-house-edge, martingale-roulette-explained, how-to-set-a-roulette-bankroll]
sources:
  - title: Long-term behaviour of casino games (arXiv 2512.20818)
    url: https://arxiv.org/abs/2512.20818
  - title: Bunching of numbers in a non-ideal roulette (arXiv 1602.06943)
    url: https://arxiv.org/abs/1602.06943
  - title: GambleAware, safer gambling information
    url: https://www.begambleaware.org
faq:
  - q: What is the house edge in roulette?
    a: 2.70% on a European single-zero wheel for every standard bet, 5.26% on an American double-zero wheel, and 1.35% on even-money bets at a French table with la partage. It is the average share of every pound staked that the casino keeps over the long run.
  - q: Does the house edge mean I lose 2.70% every spin?
    a: No. On any single spin you either win or lose the whole bet. The edge is an average over many spins. Over an hour at 40 spins and £10 a bet, the average cost is about £10.80, though the actual result on any given hour will be far from that in either direction.
  - q: Which bet has the lowest house edge?
    a: On a single-zero wheel every bet is 2.70%, so none is better than another in cost; they differ only in how swingy they are. At a French table the even-money bets drop to 1.35%. The five-number bet on an American wheel is the worst on any table at 7.89%.
  - q: Can a betting system lower the house edge?
    a: No. A system changes how much you stake on each spin, not the price of each pound staked. Over the long run the loss settles at the house edge on the total staked, whatever the pattern.
---
The house edge in roulette is the gap between the odds of a bet and what it pays. A European wheel has 37 pockets, so a single number comes up one time in 37, but a winning number pays 35 to 1, as if there were only 36 pockets. That missing pocket is the green zero, and it is worth exactly 1/37 of every pound staked to the casino: 2.70%. An American wheel adds a second zero and the edge nearly doubles to 5.26%. Nothing you do with your stakes changes those numbers.

## The straight-up bet, step by step

Put £1 on a single number on a European wheel. There are 37 pockets, 0 to 36.

- Probability of winning: 1/37. You get your £1 back plus £35.
- Probability of losing: 36/37. You lose £1.

Expected value = (1/37 × 35) + (36/37 × -1) = 35/37 - 36/37 = -1/37 = -0.0270.

So for every £1 placed on a number, the average result is a loss of 2.7p. If the bet paid 36 to 1 the two sides would cancel and the game would be fair. It pays 35 to 1, and the difference is the house edge.

## Every bet on the table costs the same

The same calculation gives the same answer for every standard bet on a single-zero wheel, because every payout is set as if the zero did not exist.

| Bet | Numbers covered | Pays | Chance of winning | Expected value per £1 |
| --- | --- | --- | --- | --- |
| Straight-up | 1 | 35 to 1 | 1/37 | -1/37 = -2.70% |
| Split | 2 | 17 to 1 | 2/37 | (2×17 - 35)/37 = -1/37 |
| Street | 3 | 11 to 1 | 3/37 | (3×11 - 34)/37 = -1/37 |
| Corner | 4 | 8 to 1 | 4/37 | (4×8 - 33)/37 = -1/37 |
| Line | 6 | 5 to 1 | 6/37 | (6×5 - 31)/37 = -1/37 |
| Dozen or column | 12 | 2 to 1 | 12/37 | (12×2 - 25)/37 = -1/37 |
| Red, black, odd, even, low, high | 18 | 1 to 1 | 18/37 | (18×1 - 19)/37 = -1/37 |

Every row ends at -1/37. A pound on red and a pound on number 17 cost exactly the same on average. What differs is the ride: red wins almost half the time and pays small, a single number wins rarely and pays big. The cost is identical.

## Why American roulette is 5.26%

An American wheel has 38 pockets: 0, 00 and 1 to 36. The payouts are the same as the European table, 35 to 1 on a number, so now two pockets are missing from the price.

Expected value of £1 straight-up = (1/38 × 35) + (37/38 × -1) = -2/38 = -0.0526.

That is 5.26%, almost double the European figure. It is the same wheel, the same table, the same chips, with one extra green pocket that costs you 2.56p more per pound. If you have the choice, there is no reason to sit at a double-zero table.

The American table also offers one bet that is worse than the rest: the five-number bet on 0, 00, 1, 2 and 3, which pays 6 to 1.

Expected value = (5/38 × 6) + (33/38 × -1) = (30 - 33)/38 = -3/38 = -7.89%.

Some casinos now run triple-zero wheels with 39 pockets and the same 35 to 1 payout: -3/39 = -7.69% on every bet. The Spingala [edges library](/features/edges-library/) rates both as bets to avoid.

## La partage: the only rule that cuts the edge

Some single-zero tables, usually labelled French roulette, return half of an even-money stake when the ball lands in zero. Red, black, odd, even, low and high are the even-money bets. With la partage:

Expected value = (18/37 × 1) + (18/37 × -1) + (1/37 × -0.5) = -0.5/37 = -1.35%.

Half the edge, on those six bets only. En prison, where the stake is held for the next spin instead of halved, works out the same in expectation. Neither rule applies to inside bets, so a number bet at a French table is still 2.70%. If a casino near you offers la partage, the even-money bets there are the cheapest roulette you can play anywhere. The [best roulette bets ranked by house edge](/guides/best-roulette-bets-by-house-edge/) puts every bet and every kind of table in one list.

## What the edge means in pounds per hour

The edge is a rate, so the cost depends on how much you put through the table. Multiply stake per spin by spins per hour by the edge:

| Wheel | Stake per spin | Spins per hour | Average cost per hour |
| --- | --- | --- | --- |
| European | £10 | 40 | £10 × 40 × 0.027 = £10.80 |
| American | £10 | 40 | £10 × 40 × 0.0526 = £21.04 |
| French, even money | £10 | 40 | £10 × 40 × 0.0135 = £5.40 |
| European | £25 | 60 | £25 × 60 × 0.027 = £40.50 |

That is the average. Any particular hour will land well above or below it, which is the whole reason people keep playing: the swings hide the price. Spingala's stake calculator does this arithmetic for whatever stake and pace you enter, so you can see the hourly cost before you sit down and decide whether it is a price you are happy to pay for the evening. [How to set a roulette bankroll](/guides/how-to-set-a-roulette-bankroll/) turns the same sum into a unit size and stop points. On a betting-shop terminal the stake column cannot go above £2, because that is the [maximum stake on a roulette machine](/guides/roulette-table-limits-explained/) in Great Britain; at £2 a spin the edge costs about 5.4p a spin on a single-zero wheel.

## Why systems do not touch it

Every betting system, Martingale, [Fibonacci](/guides/fibonacci-roulette-system/), d'Alembert and the rest, is a rule for changing the stake from one spin to the next. The edge is charged on each pound staked, so a system cannot avoid it; it can only decide how many pounds pass through. A 2025 analysis of casino games shows that for any staking strategy, profit divided by total staked converges to the house edge as the number of spins grows. Systems that stake heavily in losing runs lose a lot because they stake a lot. The [best roulette betting system comparison](/guides/best-roulette-betting-system/) shows it in practice: nine systems, 200,000 sessions each, and every one lost between £2.62 and £2.81 per £100 staked.

The only way the arithmetic above stops holding is if the wheel is not fair: if some pockets come up more often than 1 in 37. That happens on worn or tilted physical wheels: the best-known case is [Niko Tosa, who won about £1.3 million at the Ritz in 2004](/guides/niko-tosa-roulette-strategy/) by reading one old wheel, not with a staking plan. A 2016 paper in the sources works out how much bias is needed before betting on it turns positive and how big a bankroll it takes. Spingala's bias tracker runs the same statistical tests on spins you log. On an online wheel driven by a random number generator there is no bias to find. Whether a casino would rig a wheel on purpose, and what UK rules require of licensed games, is covered in [is roulette rigged?](/guides/is-roulette-rigged/)

## Where Spingala comes in

The house edge is the one number worth knowing before you play roulette, and this page is the whole of it. Spingala's Learn tab teaches it in a two-minute lesson with a quiz, the [practice table](/features/practice-table-and-coach/) lets you watch it work on play money, and the Systems Lab shows what any staking pattern does to the swings around it. The app will not reduce the edge, because nothing does. It will make sure you never sit down without knowing the price.
