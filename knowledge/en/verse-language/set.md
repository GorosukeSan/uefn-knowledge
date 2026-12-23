# set

> Summary: `set` changes the value of a `var`: `=`, `+=`, `-=`, `*=`, and `/=` for float. Setting an array or map element can fail, so it goes in a failure context. The expression's value is the assigned value.
> Applies to: UEFN v44.00 | Confidence: Standalone-verified

## Syntax
| Target | Code |
|---|---|
| Variable | `set N = 1`, `set N += 1`, `set N *= 2`, for float `set F /= 2.0` |
| Array, map or string element | `if (set A[0] = 2) {}`, `if (set M[K] = V) {}`, `if (set S[0] = 'x') {}` |
| Nested map | `if (set M[1][2] = 3) {}` |
| var field of a class | `set O.N = 1` (O may be an immutable binding) |

### What cannot be written
| Code | Error |
|---|---|
| int `set N /= 2`, `set N += 1.0` | V3509 |
| `set N := 1` | V3549 |
| A field of a struct without `<computes>`, `set S.X = 1` (also inside an array) | V3509 |
| A tuple element `set T(0) = 3`, an element of an immutable map | V3509 |
| `set (if (C?) then A else B) = 1` | V3509 |
| `set A[0] = 2` / `set M[1] = 2` outside a failure context | V3512 |
| `set X = failable expression` | V3502 |

## Rules
- `set` itself does not fail (`if (set N = 1)` alone is V3513). An element `set` fails on an out-of-range index or a missing outer key of a nested map.
- `set M[K] = V` appends a new key at the end, or rewrites an existing one without moving it.
- For an element `set` the index is evaluated before the right-hand side.
- The expression yields the assigned value (`M := (set N = 5)` gives M = 5).
- `set` needs the `<transacts>` effects. A function with no specifier, or with only `<decides>`, has them by default; `<computes>` and `<reads>` functions cannot use `set` (V3512).
- A `set` in a failure context is rolled back on failure. One in a `for` or `loop` body remains.
- Arrays, maps, strings, structs, tuples and options are values; classes are references. Changing an element of A after `B := A` leaves B unchanged.
- `set A[i] = v` and `set M[k] = v` take constant time regardless of size (VerseVM). `set X = large collection` copies.

### When the right-hand side changes the same variable
With `set X += F()` where F modifies X, UEFN and the standalone runtime gave different results. Here `V` is 10 and `Bump()` sets `V` to 100 and returns 1 (Partially verified, v44.10).
| Code | UEFN live session | Standalone runtime |
|---|---|---|
| `set B.V += B.Bump()` | 11 (reads the left first) | 101 |
| `set B.V = B.V + B.Bump()` | 11 | 11 |
| `set B.V = B.Bump() + B.V` | 101 | 101 |

To get the same result, take `Add := B.Bump()` first, then `set B.V += Add`.

## Samples
(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }

inventory := class:
    var Items:[]string = array{}
    var Counts:[string]int = map{}

    Put(Name:string)<transacts>:void =
        set Items += array{Name}
        Old := Counts[Name] or 0
        if (set Counts[Name] = Old + 1) {}

    # Fails when Index is out of range
    Rename(Index:int, Name:string)<transacts><decides>:void =
        set Items[Index] = Name
```

## Common mistakes
- Trying to change one field of a struct without `<computes>`. Make it `struct<computes>`, or rebuild the whole struct and `set` it ([struct](struct.md)).
- Choosing the target with `set (if ...) = ...`. Write a `set` in each branch.

## Related
- [var](var.md) / [effects](effects.md) / [failure](failure.md) / [array](array.md) / [map](map.md)
