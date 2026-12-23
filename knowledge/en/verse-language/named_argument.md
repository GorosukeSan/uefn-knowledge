# Named parameters (`?Name`)

> Summary: Declare a parameter as `?Name:type` and callers pass it as `?Name := value`. A parameter with a default may be omitted. Only named parameters can have defaults.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
F(A:int, ?B:int = 2, ?C:int = 3):int = ...
F(1, ?C := 10)
```

## Rules
| Code | Result |
|---|---|
| Passing by position `F(5)`, or `B := 5` | V3509 |
| Reordering named arguments | Passes |
| Positional parameter after a named one | V3629 |
| Omitting `?B:int` that has no default | V3509 |
| Default on a parameter without `?`, `F(B:int = 1)` | V3625 |
| Same name twice / unknown name | V3628 / V3509 |
| Overloads differing only in `?B` vs `?C` | V3532 |
| Storing `(1, ?B := 3)` in a variable and passing it | V3640 |

- A default expression may refer to earlier parameters (`?B:int = A * 2`, then `F(4)` gives 8).
- Omitted defaults are evaluated in declaration order; passed arguments in the order written at the call.
- `<decides>` functions take them too: `F[1, ?B := 2]`.
- A named default can be changed by an override.

## Observed behaviour
- Omitting, partly passing, reordering, and evaluation in call-site order behave the same in a UEFN live session (v44.10) (Verified).

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

Price(Base:int, ?Count:int = 1, ?Discount:int = 0)<computes>:int =
    Base * Count - Discount

Run()<transacts>:int =
    Price(100, ?Discount := 20, ?Count := 3)
```

## Related
- [archetype](archetype.md) / [tuple](tuple.md)
- [Overload rules](../uefn/01_VerseLanguage/OverloadRules.md)
