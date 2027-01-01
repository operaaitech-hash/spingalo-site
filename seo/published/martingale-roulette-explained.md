---
title: "Martingale Roulette: How It Works, When It Busts"
slug: martingale-roulette-explained
description: "Martingale roulette: double after each loss, win back one unit. From £5 with a £1,000 cap, 8 losses in a row cost £1,275, a 37% chance in 200 spins."
query: martingale roulette
type: guide
published: 2026-12-07
modified: 2026-12-31
related: [how-many-spins-until-martingale-busts, what-is-the-house-edge-in-roulette, labouchere-system-explained, roulette-table-limits-explained, how-to-set-a-roulette-bankroll]
sources:
  - title: Long-term behaviour of casino games (arXiv 2512.20818)
    url: https://arxiv.org/abs/2512.20818
  - title: The Labouchere betting system (arXiv 1707.00529)
    url: https://arxiv.org/abs/1707.00529
  - title: Martingale (betting system), Wikipedia
    url: https://en.wikipedia.org/wiki/Martingale_(betting_system)
  - title: Gambling Commission, RTS 7 Generation of random outcomes
    url: https://www.gamblingcommission.gov.uk/standards/remote-gambling-and-software-technical-standards/rts-7-generation-of-random-outcomes
  - title: GambleAware, safer gambling information
    url: https://www.begambleaware.org
howto:
  - Pick a unit, for example £5, and an even-money bet such as red, black, odd, even, low or high.
  - Bet one unit.
  - After a loss, double the stake on the same kind of bet.
  - After a win, go back to one unit. That win has recovered the whole sequence plus one unit.
  - Before you start, set the most doubles you will make and a loss at which you stop, and check the table maximum.
faq:
  - q: How does the Martingale work in roulette?
    a: You bet one unit on an even-money chance such as red, double the stake after every loss and go back to one unit after a win. From £5 the stakes run £5, £10, £20, £40, and whichever one wins puts you £5 ahead of where the sequence started.
  - q: Does Martingale work on roulette?
    a: It works in the sense that most short sessions end a few pounds up. It fails in the sense that the rare long losing run costs more than all those small wins put together, and over enough spins the loss settles at 2.70% of everything you staked, the same as any other way of betting.
  - q: How many losses in a row does it take to bust?
    a: From a £5 unit with a £1,000 table maximum, eight. The ninth stake would be £1,280, which the table will not take, and you are £1,275 down with no way to recover it in one bet.
  - q: What are the odds of eight reds in a row?
    a: On a single-zero wheel the chance of losing an even-money bet is 19 in 37. Eight in a row is (19/37) to the power of eight, which is 0.48% from any given spin. A fresh run of eight starts, on average, once every 425 spins. In a 200-spin session the chance of meeting one is about 37%.
  - q: What is the split martingale?
    a: It is another name for the Labouchere system. Instead of winning a loss back with one doubled bet, you write it on a list and win it back over several smaller wins. Stakes climb far more slowly than the Martingale's, but it needs a run of wins to finish and costs the same 2.70% of everything staked.
  - q: Does the Martingale strategy work in online roulette?
    a: The arithmetic is the same. In Great Britain, licensed online games must produce random outcomes under the Gambling Commission's technical standard RTS 7, so a single-zero game still loses 19 spins in 37 on an even-money bet, and online tables still have a maximum stake.
  - q: Is Martingale better on a European or American wheel?
    a: European. With 0 and 00 an even-money bet loses 20 times in 38, so an eight-loss run starts about once every 359 spins instead of 425, and everything staked costs 5.26% instead of 2.70%.
  - q: Is there a safer version of Martingale?
    a: The Grand Martingale (double and add a unit) is worse. The Mini Martingale (stop after three or four doubles) is just flat betting with a cap. Nothing changes the expectation, only the shape of the swings.
---
The Martingale is a roulette betting system: bet one unit on an even-money chance such as red, double the stake after every loss, and go back to one unit after a win. Most sessions end a little ahead. From £5 with a £1,000 table maximum, though, eight losses in a row cost £1,275, and in a 200-spin evening that run turns up about 37% of the time.

Each win recovers everything lost before it plus one unit of profit, which is why it feels like it cannot lose. It fails on the losing run it cannot afford, which starts about once every 425 spins. When it comes, the loss is bigger than every small win before it, and the long-run result is the same [2.70% roulette house edge](/guides/what-is-the-house-edge-in-roulette/) as any other bet.

## How the sequence works

Pick an even-money bet: red or black, odd or even, 1 to 18 or 19 to 36. Each pays 1 to 1. Start with a unit, say £5.

| Spin | Stake | Total staked so far | If this spin wins |
| --- | --- | --- | --- |
| 1 | £5 | £5 | +£5 |
| 2 | £10 | £15 | +£5 |
| 3 | £20 | £35 | +£5 |
| 4 | £40 | £75 | +£5 |
| 5 | £80 | £155 | +£5 |
| 6 | £160 | £315 | +£5 |
| 7 | £320 | £635 | +£5 |
| 8 | £640 | £1,275 | +£5 |
| 9 | £1,280 | £2,555 | +£5 |

The right-hand column is the whole appeal. However long the run, the first win puts you exactly one unit ahead of where you started the sequence. The middle column is the problem. By the eighth spin you have £1,275 on the table to defend a £5 profit.

## Why it feels like it works

The probability of losing an even-money bet on a European wheel is 19 in 37, because the zero loses too. That is 0.5135. The chance of losing twice in a row is 0.5135 squared, 0.2637. Three in a row, 0.1354. The chance that a sequence ends in a win within four spins is 1 minus 0.5135 to the fourth power, which is 93%. The same 37-pocket arithmetic sets the chance of every other bet on the layout, set out bet by bet in [roulette odds for every bet](/guides/roulette-odds-and-payouts-table/).

So nine sequences in ten resolve quickly and pay a unit each. We ran a million simulated 40-spin sessions at £5 a unit, with a £1,000 table maximum and a £1,275 bankroll (enough to take one full eight-loss run). 89% ended ahead, most of them between £65 and £105 up. The other 8% met an eight-loss run and finished £1,000 or more down, and the average session lost about £21. Anyone who has tried it for a short session has probably won, and that is why it has lasted since it was popular in 18th-century France. Underneath the comfort sits the [gambler's fallacy](/guides/gamblers-fallacy-roulette/): the feeling that a run of losses must be about to end. It will end, but not on any schedule. It is also why [roulette strategy videos on YouTube](/compare/spingala-vs-strategy-youtube/) so often end up: a filmed session is one of the many short ones.

## The spin where it falls apart

Keep going and the run you cannot afford arrives. The chance of n losses in a row is (19/37) to the power of n:

| Losses in a row | Chance from any given spin | A fresh run this long starts about once every |
| --- | --- | --- |
| 5 | 3.57% | 58 spins |
| 6 | 1.83% | 112 spins |
| 7 | 0.94% | 218 spins |
| 8 | 0.48% | 425 spins |
| 9 | 0.25% | 828 spins |
| 10 | 0.13% | 1,612 spins |

The right-hand column is the one that matters: it counts runs that start after a win, rather than overlapping windows, which is why it is about double the naive figure. An eight-spin losing run starts about once every 425 spins, and a seven-spin run about once every 218. In 40 spins the chance of meeting an eight-run is about 8%; in a single 200-spin evening it is about 37%; over 500 spins, about 70%; over 1,000 spins, about 91%.

Two things end the sequence before you can double your way out. The first is the table maximum, which every table sets and which varies from table to table ([how roulette table limits work](/guides/roulette-table-limits-explained/)). With a £1,000 cap the £1,280 ninth stake is not allowed, so eight losses in a row is the end: you have lost £1,275 and the system has no next move. The second is your own bankroll. If you brought £500, the sixth stake of £160 leaves you £185, which is £135 short of the £320 seventh stake, and the run ends at six: £315 lost. The [worked example of how many spins until Martingale busts](/guides/how-many-spins-until-martingale-busts/) turns every bankroll and cap into a chance per session. Sizing a bankroll for flat betting instead is covered in [how to set a roulette bankroll](/guides/how-to-set-a-roulette-bankroll/).

## On an American wheel it busts sooner

The double zero makes an even-money bet lose 20 times in 38 instead of 19 in 37. That small change moves every row of the table:

| | European (0) | American (0, 00) |
| --- | --- | --- |
| Chance of 8 losses in a row from a given spin | 0.48% | 0.59% |
| A fresh eight-loss run starts about once every | 425 spins | 359 spins |
| Chance of meeting one in 200 spins | 37% | 43% |
| Cost of everything staked, long run | 2.70% | 5.26% |

The table maximum and the £1,275 hole are the same on both. The American wheel simply gets you there more often and charges almost twice as much on the way. The full comparison is in [European vs American roulette odds](/guides/european-vs-american-roulette-odds/).

## Put the two sides together

Suppose you play 425 spins, the average gap between eight-loss runs. A sequence lasts about two spins on average, so that is around 200 completed sequences, each worth £5, or roughly £1,000 in small wins. Then the run arrives and takes £1,275. Net result: around £250 down, which is 2.70% of the roughly £9,000 you will have put through the table by then.

The same simulation over 200 spins shows the trade plainly. 62% of sessions ended ahead and the middle result was about £455 up, while 23% ended £1,000 or more down, and the average across all of them was about £100 lost.

That is not a coincidence of the example. Over any long stretch, the money a staking plan wins on its good sequences and loses on its bad ones averages out to the house edge on everything staked. A 2025 paper on the long-term behaviour of casino games shows this directly: profit divided by total amount wagered converges to the house edge for every betting strategy, however the stakes are arranged. Martingale stakes a great deal, because its losing sequences are expensive, so it loses 2.70% of a large number. Any [roulette system that works](/compare/spingala-vs-paid-roulette-systems/), according to its sales page, has to get past that result.

## What Martingale actually changes

It does not change the expected result. It changes the shape of the results. Flat betting £5 a spin gives you lots of small ups and downs and a slow drift down of about 13.5p a spin. Martingale gives you a long run of small, steady wins and then one large loss. The paper on [Labouchere](/guides/labouchere-system-explained/) in the sources describes the same trade for a related system: a higher chance of a small win, bought with a bigger and rarer loss.

If you enjoy a session that usually ends a little up and you can genuinely afford the occasional big loss, that is a choice you can make with your eyes open. The mistake is thinking you have found a way to beat the wheel. You have found a way to rearrange the same loss. The best-known player who did beat the wheel, as the [Niko Tosa roulette strategy](/guides/niko-tosa-roulette-strategy/) story shows, did it by reading a flawed wheel, not by staking.

## The variants, briefly

The Grand Martingale doubles and adds a unit after each loss, so the win on each sequence grows. The stakes grow faster too: 5, 15, 35, 75, 155, 315, 635. With a £1,000 cap the next stake of £1,275 is refused, so the run ends after seven losses instead of eight, with £1,235 gone. That is one spin sooner than Martingale for nearly the same loss, and a seven-loss run is about twice as likely as an eight-loss run (0.94% against 0.48%). The [Grand Martingale vs Martingale](/guides/grand-martingale-vs-martingale/) comparison runs both through 200,000 sessions on the same settings.

The split martingale is not a Martingale at all in the doubling sense. It is another name for the [Labouchere system](/guides/labouchere-system-explained/): instead of winning a loss back with one doubled bet, you add it to a list and win it back in pieces over several smaller wins. From the 1, 2, 3, 4 list at £5 a unit, eight losses in a row leave you £340 down with a next stake of £65, where the Martingale is £1,275 down and facing a refused £1,280. The price is that it needs a run of wins to finish, and it costs the same 2.70% of everything staked.

The Reverse Martingale, better known as [Paroli](/guides/paroli-system-explained/), doubles after wins instead and resets after a loss or a set number of wins. The risk profile is the opposite: many small losses, occasional bigger wins, same expectation. The [1-3-2-6 betting system](/guides/1-3-2-6-betting-system/) is a fixed four-step version of the same idea: it needs four wins in a row (5.6%) to collect its 12 units.

Some players drop progressions altogether and cover more of the table at a fixed stake instead. The [James Bond roulette strategy](/guides/james-bond-roulette-strategy/) puts the same £200 on 25 of the 37 numbers every spin, so no losing run ever forces a bigger bet. It still loses a third of its spins, at £200 a time.

Oscar's Grind is the slow alternative people reach for after a Martingale crash: the stake stays level after a loss and rises one unit after a win, for one unit of profit a series. After ten straight losses from £5 its stake is still £5. It has its own way of emptying a bankroll, which [how Oscar's Grind works and how often it busts](/guides/oscars-grind-roulette-system/) sets out.

The Mini Martingale stops after three or four doubles and accepts the loss. That caps the damage at £75 from a £5 unit, which is sensible, but it means a run of four losses costs £75 against sequences that win £5, and four losses in a row happen about 7% of the time. It is flat betting with a different rhythm. If the doubling itself is the problem, the [Fibonacci roulette system](/guides/fibonacci-roulette-system/) climbs far more slowly, at the price of needing several wins to clear a losing run. To see Martingale beside all eight alternatives on the same £500, [the best roulette betting system test](/guides/best-roulette-betting-system/) runs nine systems through 1,000,000 sessions each: Martingale reached a +£100 target 80% of the time and lost the whole £500 the other 20%.

## What to do with this

If you are going to try Martingale with real money, decide the stop before you start: a unit, a maximum number of doubles, and a loss at which you stand up. Treat the small wins as the price of the big loss you have already agreed to risk, not as evidence that it works. And run it first with play money. Spingala's [roulette strategy simulator](/features/systems-lab/), the Systems Lab, will play Martingale through five thousand sessions in a second and show you how often the session ends up, how often it ends in a bust, and what the worst one looked like. Spingala's [learn roulette app](/features/learn-course/) has a three-minute Martingale lesson that walks a losing run at £5 and ends with a quick check. If you would rather test it somewhere else as well, [the best roulette simulator for each job](/compare/spingala-vs-roulette-simulator-apps/) compares six tools, ours included, and you can [play roulette with friends](/features/betting-buddies/) on a shared play-money table to see whose Martingale breaks first. None of that will make the system win. It will show you exactly what you are buying.
