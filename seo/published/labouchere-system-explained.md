---
title: The Labouchere System Explained: The Cancellation List, a Worked Session, and What the Research Says
slug: labouchere-system-explained
description: How the Labouchere cancellation list works, a worked session, why winning one spin in three is enough to finish, and the price of the sessions that do not.
query: labouchere system
type: guide
published: 2026-12-13
modified: 2026-12-13
related: [fibonacci-roulette-system, martingale-roulette-explained, dalembert-system-explained, roulette-table-limits-explained, systems-lab]
sources:
  - title: An Investigation into Laboucheres Betting System to Improve Odds of Favorable Outcomes (Billings and Del Barco, arXiv 1707.00529)
    url: https://arxiv.org/abs/1707.00529
  - title: Long-term behaviour of casino games (arXiv 2512.20818)
    url: https://arxiv.org/abs/2512.20818
  - title: GambleAware, safer gambling information
    url: https://www.begambleaware.org
faq:
  - q: How does the Labouchere system work?
    a: Write a list of numbers whose total is the profit you want, say 1, 2, 3, 4 for ten units. Bet the first plus the last. Win and you cross both off; lose and you add the lost stake to the end of the list. When the list is empty you are up by the original total.
  - q: Why does Labouchere need fewer wins than losses?
    a: Each win removes two numbers and each loss adds one, so the list shrinks whenever you win more than one spin in three. An even-money bet on a single-zero wheel wins 18 times in 37, well above that, so with no table limit and unlimited money every list would eventually clear.
  - q: What is the catch?
    a: Real bankrolls and table limits. A losing patch makes the list longer and every stake bigger, and a long enough losing streak uses up the money you have. A 2017 simulation study found exactly this pattern: steady small gains, then a streak that wipes out the capital.
  - q: What is the reverse Labouchere?
    a: You add the stake to the list after a win and cross off the first and last numbers after a loss. Winning streaks grow the list and the stakes, and the cycle ends, down by the original list total, when the list is empty. Same long-run cost, opposite shape.
---
Labouchere, also called the cancellation system, starts with a list of numbers that add up to the profit you want. You bet the sum of the first and last numbers; a win crosses both off, a loss adds the amount you lost to the end. Because each win removes two entries and each loss adds only one, the list empties as long as you win more than one spin in three, so most sessions with a modest list end on target. The ones that do not are the price: the list grows, the stakes grow with it, and a long losing streak can take the whole bankroll.

## The rule, step by step

1. Decide the profit you want and write it as a list. For ten units: 1, 2, 3, 4.
2. Bet the first number plus the last. Here, 1 + 4 = 5 units, on an even-money chance such as red or black.
3. If you win, cross off both numbers. The list is now 2, 3.
4. If you lose, add the stake you just lost to the end. The list is now 1, 2, 3, 4, 5.
5. If the list has one number left, bet that number.
6. When the list is empty the session is over and you are up by the original total.

## A worked session

Target ten units at £5 a unit, so £50. List: 1, 2, 3, 4.

| Spin | List before | Stake (units) | Result | List after | Running total |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 2 3 4 | 5 | lose | 1 2 3 4 5 | -£25 |
| 2 | 1 2 3 4 5 | 6 | lose | 1 2 3 4 5 6 | -£55 |
| 3 | 1 2 3 4 5 6 | 7 | win | 2 3 4 5 | -£20 |
| 4 | 2 3 4 5 | 7 | lose | 2 3 4 5 7 | -£55 |
| 5 | 2 3 4 5 7 | 9 | win | 3 4 5 | -£10 |
| 6 | 3 4 5 | 8 | win | 4 | +£30 |
| 7 | 4 | 4 | win | empty | +£50 |

Four wins, three losses, and the target reached. Notice the stakes: 5, 6, 7, 7, 9, 8 and 4 units, so £20 to £45 a spin to chase a £50 profit. Labouchere keeps you betting a large fraction of the target on every spin, which is the first thing to understand about it.

## Why it usually finishes

Every win shortens the list by two and every loss lengthens it by one. On average the list shrinks whenever wins come more than half as often as losses, which is one spin in three. On a single-zero wheel even-money wins come 18 times in 37, far better than one in three, so the list is pulled hard towards empty. With no table limit and no limit on your money, every list would eventually clear. That is the appeal, and it is why the system looks unbeatable on paper.

The catch is in that sentence: no table limit and no limit on your money. Neither exists.

## Why the sessions that do not finish are expensive

A run of losses adds entries at the end, each as big as the stake just lost, and the stake is always first plus last, so after a bad patch the stakes climb. From 1, 2, 3, 4 at £5 a unit:

| Losses in a row | List after | Next stake | Total lost |
| --- | --- | --- | --- |
| 5 | 1 to 9 | 10 units (£50) | £175 |
| 10 | 1 to 14 | 15 units (£75) | £475 |
| 12 | 1 to 16 | 17 units (£85) | £630 |

After ten straight losses the list has fourteen entries. Clearing it takes seven wins with no further losses, each at 15 units (£75), or many more spins if losses keep arriving and adding to the list. The chance of ten straight losses on an even-money bet is 0.13%, but you do not need ten in a row: a stretch of, say, twelve losses in twenty spins also leaves a long list and big stakes. At £5 a unit, a £1,000 [table limit](/guides/roulette-table-limits-explained/) only bites once the stake reaches 200 units, and by then the list itself adds up to at least 200 units (£1,000) still to win back, so for a small unit it is the bankroll that runs out first.

A 2017 simulation study of the system by Billings and Del Barco ran millions of rounds and found exactly this shape: steady, roughly linear gains that make the system attractive, until a long enough losing streak exhausts the player's capital. They also found that the expected outcome tends to zero as the number of bets grows: the steady gains and the rare wipe-outs cancel. On a real wheel the zero tips that balance below zero: a paper on the long-run behaviour of casino games shows that for every staking plan, profit divided by total staked converges to the house edge, 2.70% on a single-zero wheel.

## Choosing the list

The list is the only real choice you make.

- **Shorter and smaller lists** (1, 1, 1 or 1, 2, 3) mean smaller first stakes and a smaller target.
- **Longer or larger lists** mean bigger stakes from the first spin and a list that takes longer to clear.
- **Set a stop before you start.** A maximum stake, or a list length at which you abandon the session and accept the loss. Without one, Labouchere has no natural stopping point except an empty list or an empty wallet.
- **Keep the target small next to the bankroll.** If losing the whole bankroll to win the target would feel like a bad trade, it is one. Our [bankroll guide](/guides/how-to-set-a-roulette-bankroll/) works through the sizing.

## Reverse Labouchere

Add the stake to the end of the list after a win and cross off the first and last numbers after a loss. The list grows while you win, so you ride a winning streak with rising stakes, and when the list is empty the cycle has lost the original list total, no more. It turns Labouchere's shape inside out: frequent small losses and occasional large wins instead of frequent small wins and occasional large losses. The long-run cost is the same.

## How it compares

| System | What drives the stake | Ten losses in a row from £5 |
| --- | --- | --- |
| [d'Alembert](/guides/dalembert-system-explained/) | +1 unit per loss | down £275, next stake £55 |
| Labouchere (1, 2, 3, 4) | first plus last on the list | down £475, next stake £75 |
| [Fibonacci](/guides/fibonacci-roulette-system/) | one step along 1, 1, 2, 3, 5, 8 | down £715, next stake £445 |
| [Martingale](/guides/martingale-roulette-explained/) | doubles per loss | down £5,115, next stake £5,120 |

Labouchere climbs more slowly than Fibonacci or Martingale in a single run, but it carries every loss forward on the list, so its bad nights are long rather than sudden.

## The honest summary

Labouchere is the most flexible of the classic systems and the one most likely to send you home on target on any given night. It is also a system whose losing nights involve stakes several times the size of the goal. It changes the shape of the results, never the price.

Spingala labels Labouchere "High" risk, alongside Fibonacci. Its Learn tab has a four-minute Labouchere lesson with a demo of the list filling and emptying and a short quiz, and the practice table's coach starts you on the 1, 2, 3, 4 list and calls each stake with £100 of play money. The [Systems Lab](/features/systems-lab/) runs Labouchere with the same 1, 2, 3, 4 list, starting a fresh list each time one clears, for thousands of sessions with your unit, bankroll, table maximum and target, and reports how often a session hit its target, went bust or survived, with the median and worst results. Running every system in the Lab is part of Spingala Pro (£4.99 a month after a 7-day free trial); the lesson and the practice table are free.
