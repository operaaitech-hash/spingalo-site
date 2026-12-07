---
title: How Many Spins Until Martingale Busts? A Worked Example for Every Bankroll and Table Limit
slug: how-many-spins-until-martingale-busts
description: The exact arithmetic of when a Martingale sequence hits the table limit or empties the bankroll, how often that happens per session, and what it costs when it does.
query: how many spins until martingale fails
type: guide
published: 2026-12-07
modified: 2026-12-07
related: [martingale-roulette-explained, roulette-table-limits-explained, how-to-set-a-roulette-bankroll, systems-lab, gamblers-fallacy-roulette]
sources:
  - title: Long-term behaviour of casino games (arXiv 2512.20818)
    url: https://arxiv.org/abs/2512.20818
  - title: GambleAware, safer gambling information
    url: https://www.begambleaware.org
howto:
  - Write down your unit, your bankroll and the table's maximum even-money bet.
  - Double the unit until the next stake is more than either the table maximum or what is left of the bankroll. The number of doubles you managed is the length of run that busts you.
  - Raise 19/37 to that power for the chance of that run from any given spin, and multiply by about 0.49 for how often a fresh run of that length starts.
  - Multiply by spins per session to estimate the chance of a bust tonight.
faq:
  - q: How many times can you double in Martingale?
    a: As many as the smaller of your bankroll and the table limit allows. With a £5 unit and a £1,000 cap, eight stakes fit (£5 to £640) and the ninth does not. With a £5 unit and £300 in your pocket, six stakes fit (£5 to £160) and the seventh does not.
  - q: What are the chances of losing 8 times in a row in roulette?
    a: 0.48% from any given spin on a single-zero wheel, and a fresh run of eight starts about once every 425 spins. On a double-zero wheel it is 0.59% and about once every 360 spins.
  - q: Does a bigger bankroll fix Martingale?
    a: It postpones the bust and makes it bigger. Each extra double you can afford halves the chance of busting per sequence and doubles what the bust costs. The expected result is unchanged.
---
A Martingale sequence busts on the first losing run longer than you can afford, and "afford" is set by two numbers: your bankroll and the table's maximum bet. From a £5 unit with a £1,000 table limit, that run is eight losses, which has a 0.48% chance from any given spin and starts on average once every 425 spins. From a £5 unit with £300 in your pocket, it is six losses: 1.83%, once every 112 spins, or roughly once an evening. The tables below give the number for any combination.

## Step one: how many doubles fit

Starting from a unit u, the stakes run u, 2u, 4u, 8u and so on. The k-th stake is u × 2^(k-1), and the total you have on the table after k losses is u × (2^k - 1).

| Unit £5 | Stake | Total lost if this one loses |
| --- | --- | --- |
| 1st | £5 | £5 |
| 2nd | £10 | £15 |
| 3rd | £20 | £35 |
| 4th | £40 | £75 |
| 5th | £80 | £155 |
| 6th | £160 | £315 |
| 7th | £320 | £635 |
| 8th | £640 | £1,275 |
| 9th | £1,280 | £2,555 |
| 10th | £2,560 | £5,115 |

The sequence is cut off at the first stake the table will not take or you cannot pay. With a £1,000 table maximum the ninth stake is refused, so eight losses is the end. With £300 in hand, the seventh stake (£320) is not there, so six losses is the end. With £100, the fifth stake (£80) leaves you £5 short of covering a sixth, so in practice five.

## Step two: how often a run that long happens

The chance of losing an even-money bet on a single-zero wheel is 19/37 = 0.5135, because zero loses too. The chance of n losses in a row, counted from any given spin, is 0.5135^n. A more useful number is how often a fresh run of exactly that length or longer begins, which is roughly that figure times the chance that the spin before it was a win (0.4865).

| Losses in a row | Chance from any spin | Fresh run starts about once every |
| --- | --- | --- |
| 4 | 6.95% | 30 spins |
| 5 | 3.57% | 58 spins |
| 6 | 1.83% | 112 spins |
| 7 | 0.94% | 218 spins |
| 8 | 0.48% | 425 spins |
| 9 | 0.25% | 828 spins |
| 10 | 0.13% | 1,610 spins |

On an American wheel the loss probability is 20/38 = 0.5263, and every row comes round about 15% to 25% sooner. Eight losses in a row: 0.59%, about once every 360 spins.

## Step three: the chance of busting tonight

If a run of length n starts about once every S spins, the chance of meeting at least one in a session of N spins is close to 1 minus e to the power of minus N/S.

| Bankroll and limit allow | Bust run | 100 spins | 200 spins | 500 spins |
| --- | --- | --- | --- | --- |
| 5 doubles (about £155 at £5) | 6 losses | 59% | 83% | 99% |
| 6 doubles (about £315) | 7 losses | 37% | 60% | 90% |
| 7 doubles (about £635) | 8 losses | 21% | 37% | 69% |
| 8 doubles (about £1,275) | 9 losses | 11% | 21% | 45% |
| 9 doubles (about £2,555) | 10 losses | 6% | 12% | 27% |

Read the middle column as a Friday night: 200 spins is about five hours at a live table or an hour and a half online. With £300 and a £5 unit, you have a better than even chance of going bust before the end of it. With £1,275 and a £1,000 table limit, roughly one Friday in three ends in a bust that costs more than six months of the £5 wins.

## Step four: what it costs against what it wins

Each completed sequence wins one unit. A sequence lasts about two spins on average (1 divided by the win probability of 18/37), so N spins produce about N/2 units of wins, minus the busts.

Take the £5 unit, £1,000 limit, eight-loss bust. Over 425 spins, the average gap between busts, you win about 212 sequences for £1,060 and lose one bust for £1,275: around £215 down. Over that stretch you will have staked roughly £8,000 in total, and 2.70% of £8,000 is £216. The arithmetic closes, as a 2025 paper in the sources shows it always does: profit over total staked converges to the house edge for every staking plan.

## What changing the inputs does

- **Smaller unit.** Fits more doubles under the same limit. £1 units under a £1,000 cap allow nine doubles (£1 to £512), so the bust run is ten losses, once every 1,610 spins. But each sequence now wins £1, so 1,610 spins earn about £800 and the bust costs £1,023. Same edge, slower.
- **Bigger bankroll.** Each extra double halves the bust frequency and doubles the bust size. The product is constant.
- **Stop-loss.** Deciding to stop after four losses turns Martingale into a capped system: you lose £75 about once every 30 spins and win £5 about every two spins. It is honest and it is still 2.70%.
- **Quit while ahead.** Leaving after a set profit makes most sessions winners. It does not change what happens on the night the run comes before the target.

## Try it before you believe it

Spingala's Systems Lab takes your unit, bankroll, table maximum and spins per session, runs Martingale through thousands of sessions and reports the share that bust, the median night and the worst one. Two minutes there will show you every row of the tables above as a histogram. The practice table lets you run the same thing with play money and the coach calling each doubled stake, which is the right place to discover what a £640 bet feels like.
