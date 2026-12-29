---
title: How Does the d'Alembert System Work? One Unit Up After a Loss, One Down After a Win, and Why It Drifts
slug: dalembert-system-explained
description: How the d'Alembert system works on even-money roulette bets, a ten-spin worked example, the exact formula for any session, and why the zero makes it drift.
query: how does the d'alembert system work
type: guide
published: 2026-12-13
modified: 2026-12-21
related: [martingale-roulette-explained, fibonacci-roulette-system, paroli-system-explained, how-to-set-a-roulette-bankroll, systems-lab]
sources:
  - title: Long-term behaviour of casino games (arXiv 2512.20818)
    url: https://arxiv.org/abs/2512.20818
  - title: Jean le Rond d'Alembert, biography (MacTutor History of Mathematics, University of St Andrews)
    url: https://mathshistory.st-andrews.ac.uk/Biographies/DAlembert/
  - title: Swijtink, D'Alembert and the maturity of chances, Studies in History and Philosophy of Science 17(3), 1986
    url: https://doi.org/10.1016/0039-3681(86)90012-9
  - title: GambleAware, safer gambling information
    url: https://www.begambleaware.org
howto:
  - Pick a unit, for example £5, and an even-money bet such as red, black, odd, even, low or high.
  - Bet one unit on the first spin.
  - After a loss, add one unit to your next stake.
  - After a win, take one unit off your next stake, but never go below one unit.
  - Set a stop-loss and a maximum stake before you start, and end the session when either is reached.
faq:
  - q: How does the d'Alembert system work in roulette?
    a: You bet one unit on an even-money chance such as red. After every loss you add one unit to the next stake, after every win you take one unit off, and the stake never drops below one unit. From £5 that looks like £5, £10, £15, then back to £10 after a win.
  - q: Does the d'Alembert system work?
    a: It wins when a session has roughly as many wins as losses and the stake has not climbed far, which feels like it should happen half the time. Because of the zero, losses outnumber wins by about 19 to 18, so stakes drift upwards and the long-run result is the house edge on everything staked.
  - q: Do equal wins and losses always make a profit with d'Alembert?
    a: Not quite. They do if the stake never sits at the one-unit floor when you win. With the floor, a win at one unit leaves the stake at one unit, so a win then a loss nets nothing. The exact result is unit times wins, minus unit times d(d+1)/2, where d is how many units the final stake sits above the starting unit.
  - q: Is d'Alembert safer than Martingale?
    a: Much. Stakes rise by one unit rather than doubling, so a ten-loss run from a £5 unit takes the next stake to £55 rather than £5,120. The cost is that recovery is slow, and a long bad patch leaves you betting large stakes for a long time.
  - q: What is the reverse d'Alembert?
    a: The Contra d'Alembert raises the stake one unit after a win and lowers it one unit after a loss. It rides winning streaks and gives back during losing ones. Same long-run cost, opposite shape.
---
The d'Alembert system works like this: you bet one unit on an even-money chance such as red, add one unit to your next stake after every loss, take one unit off after every win, and never go below one unit. From a £5 unit, lose, lose, win runs £5, £10, £15, then £10. It pays a unit per win while wins and losses stay level, but zero makes you lose 19 spins in 37, so the stake creeps up.

Over a long run that creep costs you the 2.70% house edge on everything you put down. Most guides stop at the rule and the claim that equal wins and losses always pay. Below is a real ten-spin session, the one formula that gives the result of any session, and why the claim is not quite true.

## The rule

1. Choose a unit, say £5, and an even-money bet: red, black, odd, even, low or high.
2. After a loss, raise the next stake by one unit.
3. After a win, lower the next stake by one unit, but never below one unit.

That is the whole system. No doubling, no lists, nothing to write down.

## How it works, spin by spin

Here are ten spins at £5 a unit: five wins and five losses, in an order chosen to show the floor at work.

| Spin | Stake | Result | Running total | Next stake |
| --- | --- | --- | --- | --- |
| 1 | £5 | win | +£5 | £5 (floor) |
| 2 | £5 | lose | £0 | £10 |
| 3 | £10 | lose | -£10 | £15 |
| 4 | £15 | win | +£5 | £10 |
| 5 | £10 | lose | -£5 | £15 |
| 6 | £15 | lose | -£20 | £20 |
| 7 | £20 | lose | -£40 | £25 |
| 8 | £25 | win | -£15 | £20 |
| 9 | £20 | win | +£5 | £15 |
| 10 | £15 | win | +£20 | £10 |

Five wins, five losses, £20 up. Not £25, because the first win came at the one-unit floor and could not lower the stake. That leaves the next stake at £10 rather than £5, one unit above where it started, and that one unit of climb is what the missing £5 pays for (the formula below shows how).

The ride matters as much as the result. After spin 7 this session was £40 down, with three losses in the last four spins and the next stake at £25. Three wins in a row rescued it. Three more losses instead (£25, £30, £35) would have left it £130 down with the next stake at £40.

## Why equal wins and losses usually pay a unit each

Lose twice then win twice from a £5 unit and you finish £10 up: the stakes are £5, £10, £15, £10. Each loss raises the stake by a unit, so the win that cancels it is placed one unit higher, and each pair nets one unit.

Guides disagree on whether this always holds. It does not, because of the floor, as spin 1 above shows. Win then lose from the start and the stake stays at £5 after the win (it cannot drop to zero), so you win £5, lose £5, and finish level with one win and one loss behind you.

## The exact formula for any session

Call the unit u, the number of wins W, and let d be how many units your final stake sits above the starting unit. Then, whatever order the spins came in and whether or not the floor was hit:

**Result = u × W − u × d(d+1)/2**

We checked this against 200,000 simulated sessions of random lengths and it matched every one. In the ten-spin table, W is 5 and the next stake is £10, so d is 1: £25 minus £5 is £20. A few more at £5 a unit:

| Session | Wins | Final stake | d | Result |
| --- | --- | --- | --- | --- |
| Eight straight losses | 0 | £45 | 8 | -£180 |
| 100 spins, 46 wins, stake ends £45 | 46 | £45 | 8 | +£50 |
| 100 spins, 45 wins, stake ends £55 | 45 | £55 | 10 | -£50 |
| 100 spins, 40 wins, stake ends £105 | 40 | £105 | 20 | -£850 |

The first part grows in a straight line with the wins you collect. The penalty grows with the square of how far the stake has climbed. That is the whole character of the system: it pays a steady unit per win while the stake stays near the bottom, and it hurts quickly once a bad patch has pushed the stake up. Twenty units of climb costs 210 units, which at £5 is £1,050 of penalty.

## Why the stake drifts up

On a single-zero wheel an even-money bet wins 18 times in 37 and loses 19, because zero is neither red nor black. Over 370 spins you expect 180 wins and 190 losses: ten more losses than wins. Each extra loss leaves the stake a unit higher, so d tends to grow by about one unit every 37 spins, and the penalty with it.

The formula does not let you escape the house edge. A paper on the long-run behaviour of casino games in the sources shows that for any staking plan, profit divided by total staked converges to the house edge, and d'Alembert is no exception. Over a long run you lose about 2.70% of everything you stake on a single-zero wheel, 5.26% on a double-zero wheel, and 1.35% on even-money bets at a French table with la partage. Because d'Alembert's stakes rise during bad patches, the total staked, and so the cost, rises with them.

## Where the name comes from

The system carries the name of Jean le Rond d'Alembert (1717 to 1783), the French mathematician. Historians of probability have written about his views on the "maturity of chances", the idea that an outcome grows more likely the longer it has not appeared (Swijtink, 1986, in the sources). That idea is the [gambler's fallacy](/guides/gamblers-fallacy-roulette/), and the system's logic leans on it: raise the stake after a loss because a win must be coming. A roulette wheel has no memory, so the next spin is 18 in 37 to win however the last ten went.

## How it compares with the other progressions

| System | After a loss | After a win | Ten losses in a row from £5 |
| --- | --- | --- | --- |
| Flat | same | same | next stake £5, down £50 |
| d'Alembert | +1 unit | -1 unit | next stake £55, down £275 |
| [Fibonacci](/guides/fibonacci-roulette-system/) | one step along 1, 1, 2, 3, 5, 8 | back two steps | next stake £445, down £715 |
| [Martingale](/guides/martingale-roulette-explained/) | double | reset | next stake £5,120, down £5,115 |

The chance of ten straight losses on an even-money bet is 0.13%, so the last column is rare for every system. The difference is what a merely bad night looks like. d'Alembert is the slowest to climb, which is its appeal and its limit: it will not bust you in one run the way Martingale can, and it will not recover a bad run quickly either, because each win also lowers the stake.

## Variants

- **Contra d'Alembert.** Raise after a win, lower after a loss. Rides streaks, gives back on reversals. Same long-run cost.
- **Oscar's Grind.** A close cousin: hold the stake after a loss, raise it one unit after a win, and stop each series at one unit of profit. The [Oscar's Grind guide](/guides/oscars-grind-roulette-system/) has the rule and the bust rates.
- **Fractional steps.** Half-unit steps instead of whole units, for a flatter ride still.
- **With a cap.** Stop raising at, say, six units, or end the session when the stake reaches it. The formula shows why this helps: capping d caps the penalty. It is the honest way to play it if you play it at all, and it pairs naturally with a stop-loss from a [bankroll plan](/guides/how-to-set-a-roulette-bankroll/).

## The honest summary

d'Alembert is a comfortable way to bet even money: small steps, no cliff edge, sessions that feel balanced. It changes the shape of the swings and nothing else. Most of its bad nights come from the square term: once the stake has climbed, the cost of being wrong rises faster than the reward for being right.

Spingala labels d'Alembert "Medium" risk, between Paroli and the [1-3-2-6 betting system](/guides/1-3-2-6-betting-system/) at low and Fibonacci and Labouchere at high. Its Learn tab has a two-minute d'Alembert lesson with a demo and a short quiz, and the practice table's coach will call each d'Alembert stake for you with £100 of play money, so you can watch a session like the one above unfold spin by spin. The [Systems Lab](/features/systems-lab/) runs d'Alembert for thousands of sessions with your unit, bankroll, table maximum and target, and reports how often a session hit its target, went bust or survived, with the median and worst results. Running every system in the Lab is part of Spingala Pro (£4.99 a month after a 7-day free trial); the lesson and the practice table are free.
