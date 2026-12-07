---
title: The Best Roulette Bets by House Edge: Only Three Things on the Table Change the Price
slug: best-roulette-bets-by-house-edge
description: A ranking of every roulette bet by house edge, from 1.35% at a French table to 7.89% on the five-number bet, and why everything in between costs exactly the same.
query: best roulette bets
type: guide
published: 2026-12-07
modified: 2026-12-07
related: [what-is-the-house-edge-in-roulette, roulette-odds-and-payouts-table, european-vs-american-roulette-odds, roulette-table-limits-explained, edges-library]
sources:
  - title: Long-term behaviour of casino games (arXiv 2512.20818)
    url: https://arxiv.org/abs/2512.20818
  - title: GambleAware, safer gambling information
    url: https://www.begambleaware.org
faq:
  - q: What is the best bet in roulette?
    a: An even-money bet at a single-zero table with la partage or en prison, at 1.35%. If no such table is available, any bet on a single-zero wheel at 2.70%. Nothing on a double-zero wheel is a good bet by comparison.
  - q: Is red or black the best bet?
    a: On a plain single-zero wheel, red costs exactly the same as a single number: 2.70%. It is the lowest-variance bet, not the cheapest. At a French table with la partage it becomes the cheapest at 1.35%.
  - q: What is the worst bet in roulette?
    a: The five-number bet on an American layout (0, 00, 1, 2, 3) at 7.89%, followed by any bet on a triple-zero wheel at 7.69%.
---
Ranked by house edge, roulette has only three tiers. Even-money bets at a single-zero table with la partage or en prison cost 1.35%. Every standard bet on a plain single-zero wheel costs 2.70%, and they are all exactly equal, from a single number to red. Every bet on a double-zero wheel costs 5.26%, with the five-number bet worse at 7.89%. So the "best bet" is a choice of table more than a choice of chip, and once you are at the right table the only thing left to choose is how swingy you want the night to be.

## The ranking

| Rank | Bet | Wheel | House edge |
| --- | --- | --- | --- |
| 1 | Red, black, odd, even, low, high | Single zero with la partage or en prison | 1.35% |
| 2 | Any standard bet | Single zero | 2.70% |
| 2 | Inside bets | Single zero with la partage (the rule covers even-money bets only) | 2.70% |
| 3 | Any standard bet | Double zero | 5.26% |
| 4 | Any bet | Triple zero | 7.69% |
| 5 | Five-number bet (0, 00, 1, 2, 3) | Double zero | 7.89% |

There are no other tiers. A corner is not cheaper than a straight-up; a dozen is not dearer than a column. The payouts on a single-zero wheel are all set one unit short of fair, and the shortfall is 1/37 of the stake on every one of them.

## Why red and 17 cost the same

£1 on red: wins 18 times in 37, pays 1 to 1. Expected value (18 - 19)/37 = -1/37.

£1 on 17: wins once in 37, pays 35 to 1. Expected value (35 - 36)/37 = -1/37.

Same number. One of them wins almost half the time by a pound; the other wins one time in 37 by £35. The variance is wildly different and the price is identical. The Spingala edges library puts it as "which box you pick changes the swings, not the cost".

## The one rule that changes the price

La partage returns half of an even-money stake when zero hits. En prison leaves it on the table for the next spin, which comes to the same thing. Either halves the edge on those six bets:

(18/37 × 1) + (18/37 × -1) + (1/37 × -0.5) = -0.5/37 = -1.35%.

These rules are common at tables labelled French roulette and at some European casinos on their main tables. Online, "French Roulette" games usually include it; "European Roulette" games usually do not. It is the single most valuable thing to look for before sitting down, and it does nothing for the inside bets, so at a French table the cheapest play is specifically the even-money boxes.

## Bets to avoid on cost grounds

- **The five-number bet.** (5/38 × 6) + (33/38 × -1) = -7.89%. The only standard bet priced worse than its wheel.
- **Anything on a triple-zero wheel.** 39 pockets, 35 to 1: -3/39 = -7.69% on every bet.
- **Side bets and bonus bets.** Many online tables add a "lucky number" or "neighbours" side bet at long odds. Price them with the same sum: payout times chance, minus the chance of losing. If the answer is worse than 2.70%, leave them.
- **"35 for 1" tables.** A payout quoted "for 1" includes the stake, so 35 for 1 is really 34 to 1: (34 - 36)/37 = -5.41%.

## Choosing variance once the price is fixed

Having picked the cheapest table available, the remaining decision is what kind of night you want.

| Preference | Bet | Typical 100-spin session at £10 |
| --- | --- | --- |
| Steady, small moves | Red, black, odd, even, low, high | within about £100 of flat |
| Occasional bigger wins | Dozen, column, line | swings of a few hundred |
| A real chance of a big night, most nights down | Corner, split, straight-up | most sessions down £200 to £300, some up £400 or more |

The expected result in every row is about £27 down. Spingala's edges library has an entry called "pick your variance on purpose" that walks through this, and the Systems Lab lets you run any bet type for a thousand sessions to see the spread rather than take it on trust.

## The honest summary

Find a single-zero wheel. If it has la partage, play the even-money boxes. After that, pick the bet whose swings you can live with, decide a stop, and know that the price is 2.70% of everything staked however you arrange the chips. A 2025 paper in the sources shows that holds for any staking plan as well as any bet. Spingala's course teaches this in a two-minute lesson, and the practice table lets you place every one of these bets with play money before you ever place one with your own.
