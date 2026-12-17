---
title: How Many Spins Until Martingale Busts? A Worked Example for Every Bankroll and Table Limit
slug: how-many-spins-until-martingale-busts
description: The exact arithmetic of when a Martingale sequence hits the table limit or empties the bankroll, how often that happens per session, and what it costs when it does.
query: how many spins until martingale fails
type: guide
published: 2026-12-12
modified: 2026-12-17
related: [martingale-roulette-explained, roulette-table-limits-explained, how-to-set-a-roulette-bankroll, systems-lab, gamblers-fallacy-roulette]
sources:
  - title: Long-term behaviour of casino games (arXiv 2512.20818)
    url: https://arxiv.org/abs/2512.20818
  - title: GambleAware, safer gambling information
    url: https://www.begambleaware.org
howto:
  - Write down your unit, your bankroll and the table's maximum even-money bet.
  - Double the unit until the next stake is more than the table maximum or more than what would be left of the bankroll. The number of stakes you could place is the length of losing run that busts you.
  - Raise 19/37 to that power for the chance of that run from any given spin, and multiply by about 0.49 for how often a fresh run of that length starts.
  - Divide the spins in your session by the answer to step three's "once every" figure and use the table in step three to turn it into a chance of busting tonight.
faq:
  - q: How many times can you double in Martingale?
    a: As many as the smaller of your bankroll and the table limit allows. With a £5 unit, a £1,000 table maximum and at least £1,275 behind you, eight stakes fit (£5 to £640) and the ninth (£1,280) is refused. With a £5 unit and £400, six stakes fit (£5 to £160, £315 in total) and the seventh (£320) cannot be covered from the £85 left.
  - q: What are the chances of losing 8 times in a row in roulette?
    a: 0.48% from any given spin on a single-zero wheel, and a fresh run of eight starts about once every 425 spins. On a double-zero wheel it is 0.59% and about once every 360 spins.
  - q: What are the odds of losing 10 times in a row on red?
    a: 0.13% from any given spin on a single-zero wheel, with a fresh run of ten starting about once every 1,610 spins. Zero counts as a loss for red, which is why the chance of each loss is 19/37 rather than a half.
  - q: Does a bigger bankroll fix Martingale?
    a: No. It postpones the bust and makes it bigger. Each extra stake you can afford roughly halves how often you bust and doubles what the bust costs, and the expected loss stays at 2.70% of everything you stake.
---
A Martingale sequence busts on the first losing run longer than you can afford, and "afford" is set by two numbers: your bankroll and the table's maximum bet. From a £5 unit with a £1,000 table maximum and at least £1,275 behind you, that run is eight losses: a 0.48% chance from any given spin, starting on average once every 425 spins. From a £5 unit with £400 in your pocket, it is six losses: 1.83%, once every 112 spins. In a 200-spin session that is a 38% and an 83% chance of busting. The tables below give the figure for any combination.

## Step one: how many stakes fit

The [Martingale](/guides/martingale-roulette-explained/) doubles after every loss, so from a unit u the stakes run u, 2u, 4u, 8u and so on. The k-th stake is u × 2^(k-1), and the total lost after k losses in a row is u × (2^k - 1).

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

The sequence ends at the first stake the table will not take or you cannot pay. With a £1,000 [table maximum](/guides/roulette-table-limits-explained/), the ninth stake of £1,280 is refused, so eight losses is the end, provided you brought the £1,275 those eight stakes need. With £400, six stakes cost £315 and the seventh needs £320 when £85 is left, so six losses is the end. With £100, four stakes cost £75 and the fifth needs £80 when £25 is left, so four losses is the end.

## Step two: how often a run that long happens

The chance of losing an even-money bet on a single-zero wheel is 19/37 = 0.5135, because zero loses too. The chance of n losses in a row, counted from any given spin, is 0.5135 to the power n. The more useful figure is how often a fresh run of at least that length begins, which is that chance times the chance that the spin before it was a win (18/37 = 0.4865).

| Losses in a row | Chance from any spin | Fresh run starts about once every |
| --- | --- | --- |
| 4 | 6.95% | 30 spins |
| 5 | 3.57% | 58 spins |
| 6 | 1.83% | 112 spins |
| 7 | 0.94% | 218 spins |
| 8 | 0.48% | 425 spins |
| 9 | 0.25% | 828 spins |
| 10 | 0.13% | 1,610 spins |

On an American wheel the chance of each loss is 20/38 = 0.5263, so every row comes round sooner: about 7% sooner for four losses, rising to about 20% sooner for ten. Eight losses in a row there is 0.59%, about once every 360 spins.

None of these runs is ever "due", and none becomes less likely after a few losses. Each spin is independent, which the [gambler's fallacy guide](/guides/gamblers-fallacy-roulette/) explains in full.

## Step three: the chance of busting tonight

If a bust run starts about once every S spins, the chance of meeting at least one in a session of N spins is close to 1 minus e to the power of minus N/S. From a £5 unit:

| Bankroll needed (or cap) | Bust run | 100 spins | 200 spins | 500 spins |
| --- | --- | --- | --- | --- |
| £155 | 5 losses | 82% | 97% | over 99% |
| £315 | 6 losses | 59% | 83% | 99% |
| £635 | 7 losses | 37% | 60% | 90% |
| £1,275, or a £1,000 table maximum | 8 losses | 21% | 38% | 69% |
| £2,555 | 9 losses | 11% | 21% | 45% |
| £5,115 | 10 losses | 6% | 12% | 27% |

Read the middle column as a long session. With £400 and a £5 unit, you are more likely than not to bust before the end of it. With £1,275 at a £1,000 table, more than one long session in three ends in a single £1,275 loss, which wipes out the winnings from 255 completed sequences.

## Step four: what it costs against what it wins

Each completed sequence wins one unit, and a sequence lasts about two spins on average. Take the £5 unit under a £1,000 cap. A sequence wins £5 with a chance of 99.52% and loses £1,275 with a chance of 0.48%:

0.99516 × £5 minus 0.00484 × £1,275 = £4.98 minus £6.17 = a loss of £1.19 per sequence.

The average amount staked in one sequence works out at £44.00, and 2.70% of £44.00 is £1.19. The two calculations agree, as a 2025 paper in the sources shows they always must: profit divided by total staked converges to the house edge for every staking plan. Over 425 spins, the average gap between busts, that is about 208 sequences, roughly £9,100 staked and about £247 lost.

## What changing the inputs does

- **Smaller unit.** Fits more stakes under the same cap. £1 units under a £1,000 maximum allow ten stakes (£1 to £512), so the bust run is ten losses, about once every 1,610 spins. But each sequence now wins £1, so those 1,610 spins earn about £785 and the bust costs £1,023. Same 2.70%, more slowly.
- **Bigger bankroll.** Each extra stake roughly halves how often you bust and doubles the bust. The expected loss per pound staked does not move.
- **Stop-loss.** Deciding to stop a sequence after four losses turns Martingale into a capped system: you lose £75 when a four-loss run comes, about once every 30 spins, and win £5 on most of the short sequences in between. It is an honest way to play and it still costs 2.70%.
- **Split the loss instead of doubling.** The [split martingale, better known as the Labouchere](/guides/labouchere-system-explained/), adds each lost stake to a list and wins it back over several wins. Its stakes climb slowly (eight losses from the 1, 2, 3, 4 list at £5 a unit leave a next stake of £65, not £1,280), so the table maximum rarely stops it, but a long losing patch still empties the bankroll and the cost is still 2.70%.
- **Quit while ahead.** Leaving at a set profit makes most sessions winners. It does nothing for the night the long run comes before the target. The [bankroll guide](/guides/how-to-set-a-roulette-bankroll/) covers stop-win and stop-loss sizing.

## Try it before you believe it

Spingala is a play-money app, so you can watch Martingale bust without paying for it. The [Systems Lab](/features/systems-lab/) takes your unit, bankroll, table maximum and spins per session, runs the system through thousands of sessions and reports how many hit their target, went bust or survived, with the median and worst results and a histogram. The full set of systems in the lab is part of Spingala Pro, £4.99 a month after a 7-day free trial. The practice table is free: pick the Martingale coach and it calls each doubled stake with play money, which is the right place to find out what a £640 bet feels like. It will not change the arithmetic above, and nothing does.
