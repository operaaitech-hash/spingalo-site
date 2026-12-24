---
title: The Systems Lab: Five Thousand Roulette Sessions in a Second
slug: systems-lab
description: How Spingala's simulator runs any betting system across thousands of sessions and reports how often it ends up, flat or bust.
query: roulette strategy simulator
type: feature
published: 2026-12-07
modified: 2026-12-21
related: [learn-course, martingale-roulette-explained, how-many-spins-until-martingale-busts, what-is-the-house-edge-in-roulette, how-to-set-a-roulette-bankroll]
faq:
  - q: What does the Systems Lab actually do?
    a: It plays a betting system through thousands of simulated sessions on a fair wheel and reports the spread of results, including how often the session hit its target, how often it went bust, the median and mean outcome, and the single best and worst sessions.
  - q: Is the simulation fair?
    a: Yes. Each spin is an independent random draw from 37 pockets (or 38, or 37 with la partage rules), exactly as a fair wheel behaves. The lab cannot make a system win, because no fair wheel can.
  - q: Which systems are in the lab?
    a: Nine. Flat betting, Martingale, Grand Martingale, Paroli, d'Alembert, Fibonacci, 1-3-2-6, Labouchere and Oscar's Grind. Flat and Martingale are free; the full set is in Spingala Pro.
---
The Systems Lab answers the question every betting system raises and no one wants to test with real money: if I played this for a hundred nights, what would happen? It runs the system you pick through thousands of simulated sessions on a fair wheel, each one spin by spin with real stakes and a real table limit, and shows the spread. Not the average, which is always the house edge, but the shape: how often you walk away up, how often you lose the lot, and what the worst night looked like.

## What you set

- **Wheel.** European single zero (2.70%), American double zero (5.26%) or French with la partage (1.35% on even-money bets).
- **Bet.** Red or black, dozen, corner, split or straight-up. Same cost per pound, very different swings.
- **System.** One of nine: flat, Martingale, Grand Martingale, Paroli, [d'Alembert](/guides/dalembert-system-explained/), Fibonacci, [1-3-2-6](/guides/1-3-2-6-betting-system/), Labouchere or [Oscar's Grind](/guides/oscars-grind-roulette-system/).
- **Unit stake, bankroll and table maximum.** The three numbers that decide where a system stops. A Martingale from £5 with a £1,000 table limit ends at eight losses; with a £500 bankroll it ends at six. The [worked example of when Martingale busts](/guides/how-many-spins-until-martingale-busts/) shows the same arithmetic on paper.
- **Spins per session and target.** How long a night is and when you would stand up.

## What you get back

For every run the lab reports:

- the share of sessions that hit the target, went bust, or survived to the end of the night;
- the median result (the typical night) and the mean result (which always drifts toward the house edge);
- the best and worst single sessions;
- a histogram in six bands: bust, down more than half, down, flat, up, and up more than half;
- one sample bankroll path, so you can see what a session actually looks like spin by spin.

The histogram is the part worth staring at. Martingale puts most of its sessions in a thin "up" band and a few in "bust". Flat betting spreads them across the middle. [Fibonacci](/guides/fibonacci-roulette-system/) and [Labouchere](/guides/labouchere-system-explained/) sit between. Same expected cost, different shapes, and the shape is what you are choosing when you pick a system.

## Why a fair simulator is the point

The lab does not have a setting that makes a system win, because the maths does not have one either. A 2025 paper the app cites shows that for any staking strategy, profit divided by total staked converges to the house edge. The lab lets you watch that happen: run enough sessions and the mean settles at 2.70% of everything staked, whatever the system. What the lab adds is everything the mean hides, which is the only honest basis for choosing how to play.

## Where it sits in the app

The lab lives under Tools alongside the edges library, the bias tracker, the session planner and the stake calculator. Flat betting and Martingale are free; the full set of systems is part of Spingala Pro. Every system except Grand Martingale has its own lesson in the Learn tab and its own coach on the [practice table](/features/practice-table-and-coach/), so you can read about a system, run it a thousand times, and then play it with play money, in that order. For all nine run on the Lab's default settings, 200,000 sessions each, see [which roulette betting system is best](/guides/best-roulette-betting-system/). If you are weighing the lab against other tools, [the roulette simulator comparison](/compare/spingala-vs-roulette-simulator-apps/) names five by the job each does best, and says where a dedicated strategy builder is the better choice.
