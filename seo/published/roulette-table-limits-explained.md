---
title: Roulette Table Limits Explained: Minimums, Maximums, and Why the Cap Is the End of Every Progression
slug: roulette-table-limits-explained
description: What roulette minimums and maximums mean, how to read the placard, and why the maximum bet is where Martingale and every doubling system stops.
query: roulette table limits
type: guide
published: 2026-12-12
modified: 2026-12-12
related: [how-many-spins-until-martingale-busts, martingale-roulette-explained, how-to-set-a-roulette-bankroll, roulette-odds-and-payouts-table, fibonacci-roulette-system]
sources:
  - title: Long-term behaviour of casino games (arXiv 2512.20818)
    url: https://arxiv.org/abs/2512.20818
  - title: The Labouchere betting system (arXiv 1707.00529)
    url: https://arxiv.org/abs/1707.00529
  - title: GambleAware, safer gambling information
    url: https://www.begambleaware.org
faq:
  - q: What is a table limit in roulette?
    a: The smallest and largest bet the table accepts. Most tables set separate limits for inside bets on the numbers and outside bets such as red, black and the dozens. The figures differ from casino to casino and table to table, so read the placard or the game's information panel before you play.
  - q: Why do casinos have maximum bets?
    a: To cap what the casino can lose on one spin. The side effect is that no doubling system can run for ever. The maximum is where Martingale, Fibonacci and every other climbing progression stops.
  - q: Does the inside minimum apply per chip or per total?
    a: It depends on the table. Some let the minimum be spread across several inside bets, others require it on each bet. The placard usually says, and if it does not, ask the dealer before the first spin.
  - q: Does a higher table maximum make Martingale safe?
    a: No. A higher cap makes the bust rarer and bigger. From a £5 unit, a £5,000 maximum lets Martingale survive ten losses instead of eight, but the bust then costs £5,115 instead of £1,275, and the expected loss is still 2.70% of everything staked.
---
A roulette table's limits are the smallest and largest bets it takes, usually set separately for inside bets on the numbers and outside bets on red, black, dozens and the rest. The maximum exists to cap what the casino can lose on a single spin. It has a second effect that matters far more to anyone running a betting system: it is the exact point at which every doubling progression fails, because the next stake is not allowed. From a £5 unit under a £1,000 maximum, a [Martingale](/guides/martingale-roulette-explained/) ends after eight losses, £1,275 down.

## Reading the placard

Limits differ from casino to casino and table to table, so there is no standard set of numbers. What there is, is a standard set of lines to look for:

| Limit | What it means | What to check |
| --- | --- | --- |
| Outside minimum | Smallest bet on an even-money chance, dozen or column | Whether it applies to each box or to your outside bets in total |
| Outside maximum | Largest single bet on an even-money chance | The number your progression runs into |
| Inside minimum | Smallest bet on the numbers | Whether it can be spread across several numbers or must be on each |
| Inside maximum | Largest bet on a single number | Whether splits, corners and lines get a larger cap, and whether the cap counts every bet that covers a number |

Inside maximums are lower for a simple reason. A chip on a single number pays 35 to 1, a chip on red pays 1 to 1, so the casino's exposure per pound is 35 times higher on the number. The full list of payouts is in the [odds and payouts table](/guides/roulette-odds-and-payouts-table/). Some tables, especially online, express the limit as a maximum payout on a spin rather than a maximum bet; the arithmetic is the same, divided by the payout.

An example placard, to show how the lines fit together: "Minimum £5. Outside maximum £1,000. Straight-up maximum £100." That is the table this guide uses for its worked figures. Yours will say something different, and it is worth writing down before you sit.

## Why the maximum ends every progression

Every doubling or climbing system assumes you can always place the next, larger stake. The table maximum says you cannot. From a £5 unit under a £1,000 maximum:

| System | Stakes (£) | Losses in a row until the cap is hit | Lost at that point |
| --- | --- | --- | --- |
| Martingale | 5, 10, 20, 40, 80, 160, 320, 640, then 1,280 refused | 8 | £1,275 |
| Grand Martingale (double plus one unit) | 5, 15, 35, 75, 155, 315, 635, then 1,275 refused | 7 | £1,235 |
| Fibonacci | 5, 5, 10, 15, 25, 40, 65, 105, 170, 275, 445, 720, then 1,165 refused | 12 | £1,880 |
| [Labouchere (split martingale)](/guides/labouchere-system-explained/) from 1, 2, 3, 4 | 25, 30, 35, 40 ... rising £5 a loss | far away; after 12 losses the list has 16 entries and the next stake is £85 | £630 after 12 losses, and the list keeps growing |
| [d'Alembert](/guides/dalembert-system-explained/) | 5, 10, 15, 20 ... rising £5 a loss | 200 | the cap is not what stops it |

The right-hand column is why the cap matters. A progression that cannot place its next stake has no way to recover the run, and the loss is locked in. An eight-loss run on a single-zero wheel has a 0.48% chance from any spin and starts about once every 425 spins. The twelve-loss run that stops [Fibonacci](/guides/fibonacci-roulette-system/) at the same cap is rarer, about once every 6,100 spins, and costs more when it comes. Labouchere and d'Alembert climb slowly enough that the cap is rarely the problem; a long bad stretch drains the bankroll first, and research on Labouchere finds exactly that trade: a high chance of finishing a list, paid for by rare, large losses.

A higher cap does not fix any of this. A £5,000 maximum lets Martingale run to ten losses (a £2,560 stake, £5,115 lost in total). That run is rarer, about once every 1,610 spins, and the bust is four times the size. A 2025 paper in the sources shows that for any staking plan, profit divided by total staked converges to the house edge, so the expected loss is 2.70% of everything staked whatever the cap. The [worked example of when Martingale busts](/guides/how-many-spins-until-martingale-busts/) turns these figures into a chance per session for every bankroll.

## Minimums and the unit

The minimum sets the smallest unit you can play, and so the smallest bankroll that makes sense at that table. The [bankroll guide](/guides/how-to-set-a-roulette-bankroll/) suggests a unit of about 1% to 2% of the bankroll for even-money bets. At a £5 minimum that means bringing £250 to £500; at a £25 minimum, £1,250 to £2,500. If the minimum is a bigger share of what you brought than that, the honest options are a lower-stakes table, flat bets on the outside boxes, or a smaller night.

The minimum also sets the cost of an hour. Expected cost is unit × spins × house edge, so a £5 unit over 100 spins on a single-zero wheel costs £13.50 on average, and a £25 unit costs £67.50. Neither figure depends on the system you use.

## What to do with this

Read the placard before the first spin and write the maximum into any plan that involves raising stakes, because it is the number that decides where the plan ends. If you flat bet, the maximum hardly matters and the minimum sets your unit.

Spingala is a play-money app for exactly this kind of homework. Its [Systems Lab](/features/systems-lab/) takes the table maximum as an input alongside your unit, bankroll and spins per session, so the bust point is modelled rather than assumed, and the session planner and stake calculator show the expected cost per hour at any stake. Both are part of Spingala Pro, £4.99 a month after a 7-day free trial. The free practice table has a Martingale coach that calls each doubled stake, so you can meet the cap with play money first. None of it changes the price of the game; it shows you where your plan stops before a real table does.
