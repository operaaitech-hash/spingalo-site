---
title: Roulette Table Limits Explained: Minimums, Maximums, and Why the Cap Is the End of Every Progression
slug: roulette-table-limits-explained
description: What roulette minimums and maximums mean, typical ranges, and why the maximum bet is where Martingale and every doubling system stops.
query: roulette table limits
type: guide
published: 2026-12-07
modified: 2026-12-07
related: [how-many-spins-until-martingale-busts, martingale-roulette-explained, how-to-set-a-roulette-bankroll, roulette-odds-and-payouts-table, fibonacci-roulette-system]
sources:
  - title: Long-term behaviour of casino games (arXiv 2512.20818)
    url: https://arxiv.org/abs/2512.20818
  - title: GambleAware, safer gambling information
    url: https://www.begambleaware.org
faq:
  - q: What is a table limit in roulette?
    a: The smallest and largest bet the table accepts. Most tables set separate limits for inside bets (numbers, splits, corners) and outside bets (red, black, dozens). A typical UK casino table might be £5 minimum and £1,000 to £5,000 maximum on even money.
  - q: Why do casinos have maximum bets?
    a: To cap the casino's exposure on any one spin. A side effect, which the casino is happy with, is that no doubling system can run for ever: the maximum is where Martingale, Fibonacci and Labouchere all stop.
  - q: Does the inside minimum apply per chip or per total?
    a: Usually per total. A £5 inside minimum means your chips across the layout must add up to at least £5, so five £1 chips on five numbers is fine. Check the placard, because some tables require the minimum on each bet.
---
A roulette table's limits are the smallest and largest bets it takes, usually set separately for inside bets on the numbers and outside bets on red, black, dozens and the rest. A typical casino table might read £5 minimum, £2,000 maximum on even money, £200 straight-up. The maximum exists to cap what the casino can lose on one spin, and it has a second effect that matters far more to anyone running a betting system: it is the exact point at which every doubling progression fails, because the next stake is not allowed.

## Reading the placard

| Limit | What it means | Typical range |
| --- | --- | --- |
| Outside minimum | Smallest even-money, dozen or column bet | £1 online, £5 to £10 in a casino |
| Outside maximum | Largest single even-money bet | £500 to £10,000 depending on the table |
| Inside minimum | Smallest total across the numbers, or smallest per bet | £1 to £5 per total, sometimes per chip |
| Inside maximum | Largest bet on a single number; splits, corners and lines usually scale (a split takes twice the straight-up max, a corner four times) | £25 to £500 straight-up |

Why the inside maximum is lower: a £500 chip on a number pays £17,500, while a £500 chip on red pays £500. Casinos cap exposure per spin, so the longer the odds, the smaller the cap. Many tables express this as a maximum payout rather than a maximum bet, for instance "maximum payout £35,000", which implies a £1,000 straight-up cap and a £17,500 even-money cap.

Online tables run the same way with smaller numbers at the bottom (10p or £1 minimums are common) and the maximum listed in the game's information panel.

## Why the maximum ends every progression

Every doubling or climbing system assumes you can always place the next, larger stake. The table maximum says you cannot. From a £5 unit:

| System | Stakes (£) | Spins until £1,000 cap is hit | Lost at that point |
| --- | --- | --- | --- |
| Martingale | 5, 10, 20, 40, 80, 160, 320, 640, then 1,280 refused | 8 losses | £1,275 |
| Grand Martingale | 5, 15, 35, 75, 155, 315, 635, then 1,275 refused | 7 losses | £1,235 |
| Fibonacci | 5, 5, 10, 15, 25, 40, 65, 105, 170, 275, 445, 720, then 1,165 refused | 12 losses | £1,880 |
| Labouchere from 1, 2, 3, 4 | grows with the list; a twelve-loss run has the next stake at about £85 | far later, but the list is 16 entries | around £700 and climbing |
| d'Alembert | 5, 10, 15, 20 ... | 200 losses | not the binding limit |

The right-hand column is why the cap matters. A progression that cannot place its next stake has no way to recover the run, and the loss is locked in. The chance of an eight-loss run on a single-zero wheel is 0.48% from any spin, with a fresh one starting about once every 425 spins; the twelve-loss run that ends Fibonacci at the same cap is rarer, about once every 6,000 spins, and costs more when it comes.

A higher cap does not fix this. A £5,000 cap lets Martingale run to ten losses (stake £2,560, total £5,115). The run is rarer, roughly once every 1,600 spins, and the bust is four times the size. The product of frequency and cost is the house edge on total stakes, which a 2025 paper in the sources shows holds for any staking plan.

## Minimums and the unit

The minimum sets the smallest unit you can play and therefore the smallest bankroll that makes sense. At a £5 minimum, a 1% unit implies a £500 bankroll for even-money play; at a £25 minimum, £2,500. Sitting at a table whose minimum is more than 2% of what you brought means a short, swingy session whatever bet you choose. Online tables with £1 minimums are the practical answer for small bankrolls, and the stake calculator in Spingala will show the expected cost per hour at any minimum before you sit down.

Inside minimums are usually a total across the layout, so £5 can be spread as five £1 chips. Some casinos require the minimum on each individual bet. The placard says which; if it does not, ask the dealer before the first spin rather than after.

## Spreading across the maximum

Players running a progression sometimes split a stake across two outside boxes to get round the cap, for example £1,000 on red and £1,000 on odd when the even-money maximum is £1,000. The casino's maximum is usually per player per bet type, and the two bets are not the same bet, so it can work. The arithmetic still does not: you are placing £2,000 at 2.70% rather than £1,000, and the run that beats one even-money bet usually beats both.

## What to do with this

Read the placard before the first spin and write the maximum into any plan that involves raising stakes, because it is the number that decides where the plan ends. If you are flat betting, the maximum is irrelevant and the minimum sets your unit. Spingala's Systems Lab takes the table maximum as an input precisely so that the bust point is modelled honestly, and the Martingale lesson in the Learn tab walks through the cap with a demo. Run the system against the cap in the lab first. It is cheaper than finding the cap at the table.
