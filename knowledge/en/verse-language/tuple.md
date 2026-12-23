# tuple

> Summary: A value type grouping a fixed number of possibly different types, like `(1, "a", 2.5)`. Take elements with `T(0)` (parentheses and an integer literal); the range is checked at compile time.
> Applies to: UEFN v44.00 | Confidence: Standalone-verified

## Syntax
| Goal | Code |
|---|---|
| Literal / type / empty | `(1, "a")` / `tuple(int, string)` / `()` |
| Element / nested | `T(0)` / `T(1)(0)` |

## Rules
| Code | Result |
|---|---|
| `T(I)` (variable index) | V3509 |
| Out of range `T(2)` (2 elements), `T(-1)` | V3536 (compile error) |
| `T[0]` | V3511 |
| Destructuring `(A, B) := (1, 2)` | V3549 |
| `(5)` | Just an int (assigning to `tuple(int)` is V3509) |
| `T.Length` | V3506 |
| `set T(0) = 5` | V3509 (`set T = (3, 4)` on a `var T` is fine) |

- A function's parameters are one tuple: pass `T := (2, 3)` as `Add(T)` to `Add(A:int, B:int)`.
- A tuple with one element type fits an array (`A:[]int = (1, 2, 3)`). The reverse is V3509.
- A literal with a failable element fails as a whole when that element fails.
- `=` compares element by element. There is no ordering. Tuples containing an ordinary class cannot be compared.
- It can be a map key (not if it contains an array).

## Observed behaviour
Checked in UEFN live sessions (v44.00, v44.10) (Verified): element access, assignment to an array, spreading into parameters.

## Samples
(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }

MinMax(A:[]int)<transacts><decides>:tuple(int, int) =
    var Lo:int = A[0]
    var Hi:int = A[0]
    for (X : A):
        if (X < Lo):
            set Lo = X
        if (X > Hi):
            set Hi = X
    (Lo, Hi)

Run()<transacts>:int =
    if (R := MinMax[array{3, 1, 4}]) then R(1) - R(0) else 0
```

## Common mistakes
- Arrays use `A[I]` (failable, at run time); tuples use `T(0)` (literal only, at compile time).
- Trying to destructure. Take `R := F()`, then `R(0)`.

## Related
- [array](array.md) / [struct](struct.md) / [comparison](comparison.md) / [map](map.md)
