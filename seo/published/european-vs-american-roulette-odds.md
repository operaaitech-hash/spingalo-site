---
title: European vs American Roulette: Why One Extra Pocket Nearly Doubles the Cost
slug: european-vs-american-roulette-odds
description: Single-zero against double-zero roulette in numbers: the 5.26% edge, the five-number bet, triple-zero wheels, and how to tell which wheel you are at.
query: european vs american roulette
type: guide
published: 2026-12-07
modified: 2026-12-07
related: [what-is-the-house-edge-in-roulette, roulette-odds-and-payouts-table, best-roulette-bets-by-house-edge, is-roulette-rigged, roulette-table-limits-explained]
sources:
  - title: Long-term behaviour of casino games (arXiv 2512.20818)
    url: https://arxiv.org/abs/2512.20818
  - title: GambleAware, safer gambling information
    url: https://www.begambleaware.org
faq:
  - q: Is European or American roulette better?
    a: European, every time. Same payouts, one fewer losing pocket. The house edge is 2.70% against 5.26%, so over an hour at the same stakes the American wheel costs almost double.
  - q: What is the difference between European and American roulette?
    a: The American wheel has a second green pocket, 00, making 38 pockets instead of 37. The payouts stay the same, so every bet wins slightly less often for the same money. The American layout also offers a five-number bet that is worse again.
  - q: Why do casinos still have American wheels?
    a: Because people play them. In the United States the double-zero wheel is the norm, and online casinos offer both. In the UK and most of Europe single-zero wheels are standard, and many land-based tables add la partage on top.
  - q: What is triple-zero roulette?
    a: A wheel with 0, 00 and 000, 39 pockets, same 35 to 1 payout. The edge is 7.69% on every bet. It has spread in some American casinos and some online lobbies. There is no reason to play it if any other wheel is available.
---
A European roulette wheel has 37 pockets: 0 and 1 to 36. An American wheel has 38: 0, 00 and 1 to 36. Both pay 35 to 1 on a single number and even money on red. That one extra green pocket means every bet on the American wheel wins a little less often for the same payout, and the house edge goes from 2.70% to 5.26%. For an hour at £10 a spin, that is the difference between an average cost of about £11 and about £21. If you can choose, choose the single-zero wheel.

## The two wheels side by side

| | European | American |
| --- | --- | --- |
| Pockets | 37 | 38 |
| Green pockets | 0 | 0 and 00 |
| Straight-up pays | 35 to 1 | 35 to 1 |
| Chance a number wins | 1 in 37 (2.70%) | 1 in 38 (2.63%) |
| Chance red wins | 18 in 37 (48.6%) | 18 in 38 (47.4%) |
| House edge, every standard bet | 2.70% | 5.26% |
| Five-number bet | not offered | 7.89% |
| Order of numbers on the wheel | 0, 32, 15, 19, 4, 21, 2, 25 ... | 0, 28, 9, 26, 30, 11, 7, 20 ... |

The last row is the easiest way to tell the wheels apart at a glance: on an American wheel the 0 and 00 sit opposite each other, and the numbers run in a different sequence. On a European wheel the single 0 sits between 26 and 32.

## The arithmetic

Expected value of £1 on a single number:

- European: (1/37 × 35) + (36/37 × -1) = -1/37 = -2.70%
- American: (1/38 × 35) + (37/38 × -1) = -2/38 = -5.26%

The same holds for every bet. Put £1 on red:

- European: (18/37 × 1) + (19/37 × -1) = -1/37 = -2.70%
- American: (18/38 × 1) + (20/38 × -1) = -2/38 = -5.26%

The payouts were set for a 36-number game. Each green pocket is one more way to lose that the payout does not account for, and each one is worth 1/37 or 1/38 of every stake to the house. Two zeros, double the price. It is not quite double in percentage terms (5.26 is 1.95 times 2.70) because the second pocket is a slightly smaller share of a bigger wheel, but for any practical purpose the American table costs twice as much to sit at.

## What it means over a session

Multiply the edge by the money that goes through the table.

| Session | European cost | American cost |
| --- | --- | --- |
| 40 spins at £5 | £5.40 | £10.52 |
| 40 spins at £10 | £10.80 | £21.04 |
| 100 spins at £10 | £27.00 | £52.60 |
| 100 spins at £25 | £67.50 | £131.50 |

These are averages, and no session lands on the average. But the swings on the two wheels are almost identical, so you are paying twice as much for the same ride. Staking systems feel the extra pocket too: a player using the [Martingale roulette system](/guides/martingale-roulette-explained/) meets an eight-loss run about once every 359 spins on an American wheel, against once every 425 on a European one.

## The five-number bet

The American layout has one bet the European layout does not: a chip on the corner where 0, 00, 1, 2 and 3 meet, covering those five numbers and paying 6 to 1.

(5/38 × 6) + (33/38 × -1) = (30 - 33)/38 = -3/38 = -7.89%.

It is the worst bet on either table. A fair payout for five of 38 numbers would be 6.6 to 1, and rounding that down to 6 costs an extra 2.63 points of edge on top of the usual 5.26. Spingala's edges library lists "never place the five-number bet" as a rule, and this is why.

## Triple zero and other variants

Some casinos, mostly in the United States and in some online lobbies, now run wheels with 0, 00 and 000: 39 pockets, still 35 to 1.

(1/39 × 35) + (38/39 × -1) = -3/39 = -7.69%.

Every bet on that wheel costs nearly three times what it costs on a single-zero wheel. The same warning applies to any layout that pays less than 35 to 1 on a number, or offers bonus side bets at long odds: read the placard, do the sum, and if the edge is above 2.70% find another table.

In the other direction, French roulette is a single-zero wheel with la partage (half an even-money stake returned when zero hits) or en prison (the stake held over for the next spin). Both cut the edge on the six even-money bets to about 1.35%, the lowest in the game (en prison is about 1.39% where a second zero loses the held stake). The inside bets at a French table are still 2.70%, as [French vs European roulette](/guides/french-vs-european-roulette/) sets out. Every one of these tables and bets is ranked side by side in [the best roulette bets by house edge](/guides/best-roulette-bets-by-house-edge/).

## How to tell which wheel you are at

In a casino, look for the 00 on the wheel or the layout; if it is there, it is an American table. Online, the game name usually says: "European Roulette", "French Roulette", "American Roulette". If it does not, count the pockets on the wheel graphic or look for a 00 on the betting grid. Live-dealer tables streamed from Europe are almost always single zero.

## Where Spingala comes in

Spingala's practice table runs a true 37-pocket European wheel with the numbers in the real order, and its Systems Lab lets you switch between European, American and French la partage to see the difference across thousands of simulated sessions. The Learn tab's lesson on the house edge covers exactly this choice. None of it changes the arithmetic on this page. It just makes sure you have seen it before you sit down.
