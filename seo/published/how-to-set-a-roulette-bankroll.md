---
title: How to Set a Roulette Bankroll: Units, Stop Points and the Cost of an Evening
slug: how-to-set-a-roulette-bankroll
description: Sizing a roulette bankroll: what a session costs at the house edge, how many units to bring, where to set stops, and what Kelly says.
query: roulette bankroll management
type: guide
published: 2026-12-10
modified: 2026-12-10
related: [what-is-the-house-edge-in-roulette, how-many-spins-until-martingale-busts, roulette-table-limits-explained, best-roulette-bets-by-house-edge, spingala-vs-spreadsheet-tracker, martingale-roulette-explained, systems-lab]
sources:
  - title: Optimal sports betting strategies in practice: an experimental review (arXiv 2107.08827)
    url: https://arxiv.org/abs/2107.08827
  - title: Long-term behaviour of casino games (arXiv 2512.20818)
    url: https://arxiv.org/abs/2512.20818
  - title: GambleAware, safer gambling information
    url: https://www.begambleaware.org
howto:
  - Decide the most you are willing to lose for the evening. That is the bankroll, and it is money you would spend on any other night out.
  - Pick a unit of about 1 to 2 percent of it for even-money bets, or half that for inside bets.
  - Work out the expected cost of the session: unit times spins times the house edge. If it is more than you would pay for the entertainment, lower the unit.
  - Set a stop-loss at the whole bankroll and a stop-win at a figure you would genuinely leave with, and write both down before the first spin.
faq:
  - q: How much should I bring to play roulette?
    a: Only what you are content to lose in full, because that is the realistic worst case for any session. A common sizing is a bankroll of 50 to 100 units of the stake you intend to play, which gives a session of a few hours on even-money bets without a bust being likely.
  - q: What is a good stop-loss for roulette?
    a: The bankroll itself, if the bankroll was sized as money you can lose. A stop-loss smaller than the bankroll is really just a smaller bankroll. The useful discipline is a stop-win: a figure at which you leave while ahead.
  - q: What does the Kelly criterion say about roulette?
    a: Zero. Kelly sizes bets in proportion to your edge, and in roulette the edge is negative, so the optimal stake for growing a bankroll is nothing. The honest use of Kelly here is as a reminder that any stake is paid entertainment.
---
A roulette bankroll is not an investment; it is the price of an evening, decided before the evening starts. Size it as the most you are content to lose, pick a unit of 1 to 2 percent of it, and check the expected cost: at 40 spins an hour on a single-zero wheel, £10 units cost about £10.80 an hour on average, with swings many times that. Write down a stop-win as well as a stop-loss, because leaving while ahead is the only "system" that reliably changes how an evening ends. Everything below is the arithmetic behind those four sentences.

## Step one: the bankroll is what you can lose

Every session can end with the whole bankroll gone. For most bets that is unlikely on any one night, but it is the honest worst case and the number should be chosen as if it will happen. If losing it would hurt beyond the evening, it is too much. A 2021 experimental review of betting strategies in the sources tests the Kelly criterion, which sizes stakes in proportion to your edge; with a negative edge, Kelly's answer is to stake nothing. Spingala's edges library has that entry under "Kelly says zero", and it is the right frame: whatever you bring, you are paying for the ride.

## Step two: the unit

The unit is the amount placed on a single spin. The usual guidance:

| Bet type | Unit as share of bankroll | Why |
| --- | --- | --- |
| Even money (red, black, odd, even, low, high) | 1% to 2% | Wins almost half the time; swings are small |
| Dozens, columns, lines | 1% | Wins a third or a sixth of the time; swings are bigger |
| Corners, splits, straight-up | 0.5% or less | Wins rarely; long losing stretches are normal |

With a £300 bankroll that is £3 to £6 on red, £3 on a dozen, £1.50 on a number. If the table minimum is higher than the unit these shares give you, the bankroll is too small for that table: raise it, find a lower-stakes table, or stay on the outside boxes.

## Step three: the expected cost

Cost per hour = unit × spins per hour × house edge. The figures below use the edges rounded to 2.70%, 1.35% and 5.26%, as in the house edge guide.

| Unit | Spins per hour | Wheel | Cost per hour |
| --- | --- | --- | --- |
| £5 | 40 | Single zero (2.70%) | £5.40 |
| £10 | 40 | Single zero | £10.80 |
| £10 | 40 | French la partage, even money (1.35%) | £5.40 |
| £10 | 40 | Double zero (5.26%) | £21.04 |
| £25 | 60 | Single zero | £40.50 |

That is the average, and no hour lands on the average: the standard deviation of an hour of £10 even-money bets is about £63, so most hours finish somewhere between £75 down and £50 up. The expected cost is still the right test. If £10.80 an hour sounds reasonable for an evening's entertainment, £10 units are fine. If £40 an hour does not, £25 units are not, whatever happened last time.

## Step four: how long the bankroll lasts

For even-money bets at 1% to 2% units, a session of up to 200 spins rarely exhausts the bankroll. Over 200 spins the average drift is about 5.4 units down and the standard deviation about 14 units. At 1% units the bankroll is 100 units, so losing it all needs a run nearly seven standard deviations against you. At 2% units it is 50 units and about three standard deviations: rare, but it does happen. For inside bets at the same unit it is a different story, because losing stretches of 50 or more spins on a straight-up bet are routine. That is why the unit is smaller.

Progressions change this completely. A [Martingale](/guides/martingale-roulette-explained/) from a £5 unit needs £1,275 to survive eight losses, and under a £1,000 [table maximum](/guides/roulette-table-limits-explained/) the ninth stake of £1,280 is refused however much you brought. So the bankroll becomes "whatever eight doubles of your unit come to", and an eight-loss run still starts about once every 425 spins ([how many spins until Martingale busts](/guides/how-many-spins-until-martingale-busts/) works it through for every bankroll).

## Step five: stops

- **Stop-loss.** The bankroll. If you sized it honestly it does not need a second line. A stop-loss below the bankroll is a smaller bankroll; use that number instead.
- **Stop-win.** A figure you will actually leave at. Half the bankroll is a common choice. The maths does not change, since the house edge applies to every spin you play, but a stop-win decides when you stop playing, and the fewer spins you play the less the edge takes. It is also the difference between a good night and a good night given back.
- **Time.** An hour limit does the same job from the other direction.

Write all three down before the first spin. The Spingala planner does this and shows the expected cost of the plan alongside the stop points.

## Bringing it together

| Bankroll | Bet | Unit | Session | Expected cost | Stop-win |
| --- | --- | --- | --- | --- | --- |
| £200 | Red or black | £4 | 2 hours, 80 spins | £8.64 | £100 |
| £500 | Dozens | £5 | 2 hours, 80 spins | £10.80 | £200 |
| £500 | Straight-up | £2.50 | 2 hours, 80 spins | £5.40 | £300 |
| £1,000 | Even money, French table | £15 | 3 hours, 120 spins | £24.30 | £400 |

The expected costs look small because they are: roulette at sensible units is cheap entertainment. The bankrolls look large because the swings are many times the cost, and the money has to be there to absorb them without it mattering.

## What Spingala adds

The stake calculator does the cost-per-hour sum for any unit, pace and wheel. The session planner takes a bankroll and sizes the stop-loss and stop-win. The [Systems Lab](/features/systems-lab/) runs your plan for thousands of sessions and shows how often it hit the target, went bust or survived, so you can see how a £200 even-money night with a £100 stop-win tends to end before you have one. You can try the [practice table](/features/practice-table-and-coach/) with £100 of play money to feel the swings first.

The limits, plainly: none of it changes the house edge, which a 2025 paper in the sources shows holds for every staking plan. The calculators and the full Systems Lab are part of Spingala Pro, £4.99 a month after a 7-day free trial; the course and the practice table are free. It is play money only and never links to a casino. What it does is make the price visible, and a visible price is one you can decide about.
