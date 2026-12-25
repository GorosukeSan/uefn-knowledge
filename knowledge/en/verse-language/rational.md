# rational (the result of integer division)

> Summary: `int / int` yields a rational and fails on division by zero. All you can do with it is `=` / `<>` and turn it back into int with `Floor` / `Ceil`. There is no arithmetic and no ordering.
> Applies to: UEFN v44.10

## Syntax
| Code | Result |
|---|---|
| `if (X := 7 / 2)` | OK |
| `X := 7 / 2` outside a failure context | V3512 |
| `Floor(7 / 2)`, `Ceil(7 / 2)` | OK (parentheses; the rational versions cannot fail) |
| `Floor[7 / 2]` | V3511 |
| `Int(7 / 2)`, `Round(7 / 2)` | No rational versions |
| `F(4)` for `F(R:rational)` | OK (int is a subtype of rational) |
| `X + 1`, `-X`, `X / 2`, `X < Y`, `7 / 2 / 2` | V3509 |
| `"{X}"` | V3509 |
| `F():int = X` | V3510 (`I:int = X` for a variable is V3509) |
| Overloads `F(X:int)` and `F(X:rational)` | V3532 |
| `set R = 1 / 3` | V3502. Bind it first: `if (Third := 1 / 3) { set R = Third }` |

## Rules
- Division by zero makes `/` itself fail (not `Floor`).
- Numerator and denominator are arbitrary precision, so there is no rounding error. Equal reduced values are equal, also against int. The sign may be on either side: `1 / -3 = -1 / 3` succeeds.
- Comparing with a float, `1 / 2 = 0.5`, compiles but always fails.
- Inside arrays, options, tuples and structs they compare by value, and they can be map keys.
- `Floor` rounds toward -∞ and `Ceil` toward +∞ (not toward zero).
- `1 / 2` cannot be a module-level or field initial value (V3512). `R:rational = 2` passes.
- It cannot be a `<persistable>` field (V3662); save numerator and denominator as int.
- `Floor(10 - 4 / 2)` binds `/` first and becomes V3509.

### Ordering
There is no `<`, and you cannot define `operator'<'` yourself.

| To compare | Write |
|---|---|
| `X` (rational) less than `N` (int) | `Floor(X) < N` |
| `X` greater than `N` | `Ceil(X) > N` |
| `X` at most / at least `N` | `Ceil(X) <= N` / `Floor(X) >= N` |
| `A/B` less than `C/D` | `A * D < C * B` (reverse if `B * D` is negative) |

## Observed behaviour
The following hold in a UEFN live session (v44.10).
- `4 / 2 = 2` and `1 / 2 = 2 / 4` succeed; `1 / 2 = 0.5` and `4 / 2 = 2.0` fail.
- Round to the nearest integer, halves up, with `Floor((2 * A + B) / (2 * B))`: 5/2 → 3, -5/2 → -2.
- `var R:rational = 2` accepts `1 / 3` later (through a variable).

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

# Page count rounded up (0 when PerPage is 0)
PageCount(Total:int, PerPage:int)<computes>:int =
    if (N := Ceil(Total / PerPage)) then N else 0
```

## Common mistakes
- Rounding a division through float (`Floor(A / B)` has no error). Division by zero falls into the `else` of `if`.
- Using `%` for remainder (use `Mod[A, B]`; [arithmetic](arithmetic.md)).

## Related
- [int](int.md) / [float](float.md) / [arithmetic](arithmetic.md) / [comparison](comparison.md)
- [Floor API](../verse-api/Verse/Verse/Floor.md)
