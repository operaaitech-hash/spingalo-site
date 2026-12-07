---
title: The Labouchere System Explained: The Cancellation List, a Worked Session, and What the Research Says
slug: labouchere-system-explained
description: How the Labouchere cancellation list works, a worked session, why wins on a third of spins finish it, and the price of the sessions that do not.
query: labouchere system
type: guide
published: 2026-12-07
modified: 2026-12-07
related: [fibonacci-roulette-system, martingale-roulette-explained, dalembert-system-explained, how-to-set-a-roulette-bankroll, systems-lab]
sources:
  - title: The Labouchere betting system (arXiv 1707.00529)
    url: https://arxiv.org/abs/1707.00529
  - title: Long-term behaviour of casino games (arXiv 2512.20818)
    url: https://arxiv.org/abs/2512.20818
  - title: GambleAware, safer gambling information
    url: https://www.begambleaware.org
faq:
  - q: How does the Labouchere system work?
    a: Write a list of numbers whose total is the profit you want, say 1, 2, 3, 4 for ten units. Bet the first plus the last. Win and you cross both off; lose and you add the lost stake to the end of the list. When the list is empty you have your target.
  - q: Why does Labouchere need fewer wins than losses?
    a: Each win removes two numbers and each loss adds one, so the list shrinks whenever wins are more than half as frequent as losses. Winning one spin in three is enough to finish, which is why most sessions reach their target.
  - q: What is the catch?
    a: The sessions that do not finish. The list grows and the stakes with it, and a long losing patch leaves you placing very large bets to clear a long list. A 2017 paper found exactly this trade: a higher chance of a small win bought with a larger, rarer loss.
---
Labouchere, also called the cancellation system, starts with a list of numbers that add up to the profit you want. You bet the sum of the first and last numbers; a win crosses both off, a loss adds the lost amount to the end. Because each win removes two entries and each loss adds only one, the list empties as long as you win more than one spin in three, and most sessions therefore end on target. The sessions that do not are the price: the list grows, the stakes grow with it, and a 2017 study of the system in the sources puts the trade plainly, a higher chance of a small win in exchange for a bigger and rarer loss.

## The rule, step by step

1. Decide the profit you want and write it as a list. For ten units: 1, 2, 3, 4.
2. Bet the first number plus the last. Here, 1 + 4 = 5 units.
3. If you win, cross off both numbers. The list is now 2, 3.
4. If you lose, add the stake you just lost to the end. The list is now 1, 2, 3, 4, 5.
5. Keep going. When the list is empty the session is over and you are up by the original total.
6. If the list has one number left, bet that number.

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

Four wins, three losses, and the target reached. Notice the stakes: 5, 6, 7, 7, 9, 8, 4 units, so £25 to £45 a spin to chase a £50 profit. Labouchere keeps you betting a meaningful fraction of the target on every spin.

## Why it usually finishes

Every win shortens the list by two and every loss lengthens it by one. The list shrinks on average whenever wins happen more than half as often as losses. On a single-zero wheel wins are 18 to 19 against losses, far better than the one-in-three needed, so the list is strongly pulled toward empty. That is why a Labouchere session, started with a modest list and a decent bankroll, reaches its target most of the time, often in a dozen spins or so.

## Why the sessions that do not finish are expensive

The pull toward empty is on average. A run of losses adds entries at the end that are each as big as the stake just lost, and the stake is always first plus last, so after a bad patch the stakes climb fast. From the list above, five losses in a row take it to 1, 2, 3, 4, 5, 6, 7, 8, 9 with a next stake of 10 units and £175 down; ten losses in a row put the next stake at 15 units with £475 down, and the list is fifteen entries long. Clearing a fifteen-entry list needs eight wins net of further losses, at stakes of 10 to 20 units each.

The 2017 paper in the sources models this exactly. For a fixed target and bankroll, Labouchere achieves a higher probability of reaching the target than flat betting, and the sessions that fail lose more. The expected result is unchanged. A 2025 paper on the long-run behaviour of casino games gives the general version: profit over total staked converges to the house edge for every staking plan.

## Choosing the list

The list is the only real choice. A short list with small numbers (1, 1, 1, 1) means small stakes and a small target; a long or large list means bigger stakes from the start. Common sense rules:

- Make the target a small fraction of the bankroll, perhaps 5%.
- Set a stop: a maximum stake, or a list length at which you abandon the session and accept the loss.
- Never add to the list to chase a loss you have already decided to stop at.

## Reverse Labouchere

Add the stake to the list after a win and cross off after a loss. The list grows while you win and shrinks while you lose, so you ride a winning streak with rising stakes and lose a small, bounded amount when the streak ends. Same expectation, opposite shape, and a favourite of people who want the big wins to be the rare events rather than the big losses.

## The honest summary

Labouchere is the most flexible of the classic systems and the most likely to send you home on target. It is also the one whose bad nights involve the largest stakes relative to the goal. Spingala teaches it in the Learn tab with a demo of the list filling and emptying, the practice table's coach runs it for you with play money, and the Systems Lab will run your exact list through a thousand sessions and show the share that finish, the share that hit your stop, and what the worst one cost.
