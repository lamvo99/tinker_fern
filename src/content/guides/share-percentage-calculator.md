---
title: 'Share percentage: what percent is one number of another?'
seoTitle: 'Share Percentage Calculator Guide'
description: 'The share percentage formula with worked examples for budgets, scores and surveys, plus the mistakes that flip the numerator and denominator.'
category: data
relatedTools: ['percentage-calculator', 'date-calculator', 'unit-converter']
reviewed: '2026-12-09'
order: 23
---

A share percentage answers one question: **what part of the whole is this?** If a team spends 240 of its 800-hour budget, the share is 30%. The number is useful because it puts different-sized totals on the same 0–100 scale.

The formula is short:

```text
share % = (part ÷ whole) × 100
```

The whole must be the total that the part belongs to. Everything else in this guide follows from that sentence.

## Worked examples

| Situation           |         Part |         Whole | Calculation          |       Share |
| ------------------- | -----------: | ------------: | -------------------- | ----------: |
| Budget used         |    240 hours |     800 hours | 240 ÷ 800 × 100      |         30% |
| Test score          |     45 marks |      60 marks | 45 ÷ 60 × 100        |         75% |
| Survey response     |  128 replies |      400 sent | 128 ÷ 400 × 100      |         32% |
| Traffic from search | 1,250 visits | 50,000 visits | 1,250 ÷ 50,000 × 100 |        2.5% |
| Disk used           |        90 GB |        512 GB | 90 ÷ 512 × 100       | about 17.6% |

A quick mental check: half is 50%, a quarter is 25%, a tenth is 10%. If the result is far from those landmarks, confirm which number is the whole before trusting it.

## Share versus percentage change

These two are often mixed up because both return a percentage.

- **Share** compares a part with its whole at one moment: 45 of 60 marks is 75%.
- **Change** compares a new value with an old value over time: going from 60 to 45 is a 25% decrease.

The denominators differ. Share divides by the whole; change divides by the _starting_ value. The same two numbers can produce a 75% share and a 25% change, and both can be correct.

## Percentage points versus percent

If an approval rate moves from 40% to 50%, it rose by **10 percentage points** but by **25 percent** relative to its old value. News reports often blur the two. When the subject is already a percentage, say "percentage points" for the subtraction and "percent" for the relative change.

## Common mistakes

1. **Dividing by the part.** 45 ÷ 60 is a share; 60 ÷ 45 is not. If the answer is above 100%, the whole and the part are probably swapped.
2. **Using a whole that does not contain the part.** Responses from one region divided by total responses from another region produce a meaningless share.
3. **Rounding too early.** Round only the final display value. Rounding 1,250 ÷ 50,000 to 0.03 before multiplying loses precision.
4. **Mixing 0–1 and 0–100.** A spreadsheet may store 30% as `0.3`; multiplying by 100 again gives 3,000%.
5. **Dividing by zero.** If the whole is zero, the share is undefined, not 0%. A tool should say so rather than print infinity.

## When the whole is a range

Sometimes the denominator is a budget range or an estimate. Compute the share for the low and high ends and report both, for example "between 28% and 32% of the budget". A single number implies precision that the input does not have.

## Checking the result

Multiply the share back by the whole: 30% of 800 is 240, which is the original part. This one-step reverse check catches most denominator mistakes. For repeated work, keep the formula next to the data so the columns are unambiguous.

The [percentage calculator](/tools/percentage-calculator) has a dedicated "X is what % of Y" mode for this calculation, alongside percent-of and percent-change modes. It shows the formula and refuses a zero denominator instead of returning a misleading result. For time-based change rather than share, the [date calculator](/tools/date-calculator) is the better fit.
