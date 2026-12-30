---
title: The Gambler's Fallacy, Explained With Roulette: Why Black Is Never "Due"
slug: gamblers-fallacy-roulette
description: What the gambler's fallacy is, the Monte Carlo night of 1913, why eight reds in a row change nothing, and the hot-number version of the mistake.
query: gambler's fallacy roulette
type: guide
published: 2026-12-11
modified: 2026-12-11
related: [is-roulette-rigged, martingale-roulette-explained, what-is-the-house-edge-in-roulette, spingala-vs-strategy-youtube, learn-course]
sources:
  - title: Bunching of numbers in a non-ideal roulette (arXiv 1602.06943)
    url: https://arxiv.org/abs/1602.06943
  - title: Families of discrete circular distributions with some novel applications (arXiv 2009.05437)
    url: https://arxiv.org/abs/2009.05437
  - title: Gambler's fallacy, including the Monte Carlo casino run of 1913 (Wikipedia)
    url: https://en.wikipedia.org/wiki/Gambler%27s_fallacy
  - title: GambleAware, safer gambling information
    url: https://www.begambleaware.org
faq:
  - q: What is the gambler's fallacy?
    a: The belief that a result which has not come up for a while is more likely to come up next, or that a result on a streak is less likely to continue. On a fair wheel each spin is independent, so the chance of red is 18 in 37 whatever came before.
  - q: After eight reds in a row, is black more likely?
    a: No. The chance of black on the next spin is 18 in 37, as it was on every spin before. Nine reds in a row is rare, but once eight have happened the ninth is an ordinary spin.
  - q: What about hot and cold numbers?
    a: Same mistake in the other direction. A number that has come up three times tonight is not more likely to come up again, and one that has not appeared in 200 spins is not overdue. On a fair wheel every number is 1 in 37 on every spin.
---
The gambler's fallacy is the feeling that the wheel owes you something: that after eight reds black is "due", or that a number which has not come up all night must be about to. On a fair wheel it is simply false. The ball does not know what happened last spin. The chance of black is 18 in 37 after eight reds, after eighty, and after none. Nine reds in a row is rare, at 0.15% before the sequence starts (about one sequence in 655), but once eight have landed the ninth is a plain spin, and anyone betting black "because it has to come" is placing an ordinary 2.70% bet with extra confidence.

## The arithmetic

Before any spins, the chance of nine reds in a row on a single-zero wheel is (18/37) to the ninth power: 0.0015, or about one sequence in 655.

After eight reds have happened, the chance of a ninth red is 18/37 = 0.486, exactly as it was for the first. For how often a number goes missing over 37 or 100 spins, and how likely each length of red streak is, see [roulette odds for every bet](/guides/roulette-odds-and-payouts-table/).

The two numbers describe different questions. The first asks about a sequence that has not begun. The second asks about one spin, with the sequence already in the past. People feel the first number when they are looking at the second spin, and that is the fallacy in one sentence.

## Monte Carlo, August 1913

The fallacy is sometimes called the Monte Carlo fallacy after a night at the casino there, usually dated 18 August 1913, when black is reported to have come up 26 times in a row. The story, as it is usually told, is that players bet heavily against black, reasoning that the run could not continue, and lost millions of francs. No record from the night itself survives in the usual retellings, so treat the details as the traditional account. The chance of 26 blacks in a row from the start is (18/37) to the 26th, about one in 137 million. Either colour 26 times running is twice as likely, about one in 68 million. The chance of a 27th black after 26 had already happened was 18 in 37.

## Why the mind does it

A run of eight reds feels like a pattern that needs correcting, because in most of life streaks do mean something: a player on form, a machine that is sticking. A fair wheel is one of the few places where the past carries no information at all, and the mind is not built for that. Spingala's myths screen covers this one, red being "due", and the very first lesson in the course says it in five words: the wheel has no memory.

## The hot-number version

The same mistake runs the other way. "Hot" numbers (the ones on the display board that have come up recently) and "cold" numbers (the ones that have not) are both treated as information. On a fair wheel they are not. Over 37 spins you would expect each number once on average, but the actual spread is lumpy: some numbers appear two, three or four times, and on average about 36% of the numbers (around 13 of them) do not appear at all, because (36/37) to the 37th power is 0.363. That is what randomness looks like. The board is history, not forecast, which is why there is no [best number to bet on in roulette](/guides/best-number-to-bet-on-in-roulette/).

There is one real exception, and it is the subject of two papers in the sources. A physical wheel that is worn or tilted can genuinely favour some pockets, and then the recent history does carry information, because it is evidence of the bias. The 2016 paper models a wheel whose pockets come up with slightly unequal chances and finds the critical amount of unevenness above which betting on recently drawn numbers has a positive expectation, along with an estimate of the starting capital needed; the 2020 paper develops statistical tests for uniformity, that is for an unbiased wheel, and applies them to roulette spin data. The catch is sample size: distinguishing a pocket that comes up 1 time in 34 from one that comes up 1 in 37 takes thousands of spins of the same wheel, not a display board showing the last twenty. Spingala's bias tracker runs this kind of check on spins you log, a chi-square test across the pockets and a z-test on sectors, and tells you whether the results look biased or are just noise. With a short log the honest answer is nearly always that there is not enough evidence either way.

The best-known player to beat a wheel did not use the board at all. [Niko Tosa's roulette strategy](/guides/niko-tosa-roulette-strategy/) at the Ritz in 2004 was to watch the spin in front of him on one flawed wheel, the opposite of reading the past.

Online roulette has no such exception. A random number generator has no wear and no tilt. Hot and cold numbers on an online board are pure fallacy.

## How the fallacy costs money

The fallacy does not change the odds of a spin, so on its own it costs nothing extra: a bet on black after eight reds is a normal bet. It costs money through what it does to stakes. The Monte Carlo players raised their bets as the run went on because each black made the next red feel more certain. Martingale is the fallacy turned into a system: the doubling is only comfortable if you believe the run must end soon. The run does end, eventually, but not on any schedule, and the doubled stakes are real.

## The opposite error

Some players reason the other way: red is on a streak, so bet red. On a fair wheel this is equally wrong and equally harmless as a single bet. It becomes expensive the same way, when the belief changes the size of the stake. [Paroli](/guides/paroli-system-explained/) is the disciplined version of streak-riding: Spingala's Paroli lesson doubles after a win and resets after three wins or any loss, so the streak length is fixed in advance and a failed streak costs one unit. The [1-3-2-6 betting system](/guides/1-3-2-6-betting-system/) fixes it at four wins, which come in a row 5.6% of the time on an even-money bet.

## What to do with this

Treat the display board as decoration. Decide the unit and the stops before the first spin and do not let anything the wheel does change them. If a run makes you want to bet more, that is the fallacy talking, and the planner's stop points are there to answer it. Spingala's course covers the fallacy in its first basics lesson and on the myths screen, and the "what a betting system is" lesson explains why no rule about the next stake changes the 2.70% price. The practice table, with £100 of play money, is a good place to watch a run of eight reds happen with play money and notice that the ninth spin feels no different to the wheel.
