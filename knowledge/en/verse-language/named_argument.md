# Named parameters (`?Name`)

> Summary: Declare a parameter as `?Name:type` and callers pass it as `?Name := value`. A parameter with a default may be omitted. Only named parameters can have defaults.
> Applies to: UEFN v44.10

## Syntax
```verse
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
| No value, `F(?B)` | V3509, plus V3506 (V3630 when a variable has that name). Write `?B := B` even then |
| `?A := 5` for a parameter without `?` | V3509 (`A := 5` passes, but the name is not checked) |
| Storing `(1, ?B := 3)` in a variable and passing it | V3640 |
| A tuple for two parameters plus a name, `F(T, ?C := 4)` | V3509 (`F(T)` alone passes; otherwise `F(T(0), T(1), ?C := 4)`) |

Overloads must not both match the same call. Some pairs are only reported at the call:

| Pair | Result |
|---|---|
| `F(?B:int)` and `F(?C:int)` | Passes (both required, so the name tells them apart) |
| `F(?B:int = 1)` and `F(?C:int)` | Passes |
| `F(?B:int = 1)` and `F(?C:int = 1)` | V3532 (`F()` matches both) |
| `F()` and `F(?B:int = 1)` | V3532 |
| `F(A:int)` and `F(A:int, ?B:int = 1)` | The declarations pass, but calling `F(1)` is V3518 (`F(1, ?B := 2)` passes) |
| `F(?B:int)` and `F(B:int)` | Passes |
| `F(?B:int)` and `F(?B:string)` | Passes |
| `F(?B:int, ?C:int)` and `F(?C:int, ?B:int)` | V3532 (order does not count) |

- A default expression may refer to earlier parameters (`?B:int = A * 2`, then `F(4)` gives 8).
- Passed arguments are evaluated first, in the order written at the call. The defaults of omitted ones follow, in declaration order.
- In a method, a default may also use the instance's fields. It cannot refer to later parameters (V3502). It cannot call `<suspends>` or `<decides>` functions, even when the function itself is `<suspends>` or `<decides>`, nor a function with no specifier, nor a `<transacts>` function when the function is `<computes>` (V3512). Give the called function `<transacts>` or `<computes>`.
- `<decides>` functions take them too: `F[1, ?B := 2]`. So do `<constructor>` functions and extension methods.
- An override can change the default value. The actual instance's class decides which default is used, even through a variable of the parent type.
- An override cannot rename or remove a named parameter, or remove its default (V3523 etc.). It can add one that has a default.

## Observed behaviour
- Omitting, partly passing, reordering, and evaluation in call-site order behave the same in a UEFN live session (v44.10).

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
