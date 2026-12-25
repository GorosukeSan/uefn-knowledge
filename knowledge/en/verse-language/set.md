# set

> Summary: `set` changes the value of a `var`: `=`, `+=`, `-=`, `*=`, and `/=` for float. Setting an array or map element can fail, so it goes in a failure context. The expression's value is the assigned value.
> Applies to: UEFN v44.00

## Syntax
| Target | Code |
|---|---|
| Variable | `set N = 1`, `set N += 1`, `set N *= 2`, for float `set F /= 2.0` |
| Array, map or string element | `if (set A[0] = 2) {}`, `if (set M[K] = V) {}`, `if (set S[0] = 'x') {}` |
| Nested map | `if (set M[1][2] = 3) {}` |
| var field of a class | `set O.N = 1` (O may be an immutable binding) |
| The object's own field | `set N = 1`, `set Self.N = 1` |
| Field of a class inside an array, map or option | `set Items[0].N = 1`, `set M[K].N += 1`, `set Opt?.N = 1` (in a failure context; the container needs no `var`) |
| Field of a class returned by a call | `set Get().N = 1` |
| Field of a `struct<computes>` | `set S.X = 1`, `if (set List[0].X = 1) {}` (the variable must be `var`) |
| Tuple or option | As a whole: `set T = (3, 4)`, `set Opt = option{2}` |

What matters is whether the place finally changed is a `var`. For a class field, that field needs `var`. Arrays, maps and structs are values, so the variable holding them needs `var`.

### What cannot be written
| Code | Error |
|---|---|
| int `set N /= 2`, `set N += 1.0` | V3509 |
| `set N := 1` | V3549 |
| A field of a struct without `<computes>`, `set S.X = 1` (also inside an array) | V3509 |
| A tuple element `set T(0) = 3`, an element of an immutable map | V3509 |
| `set (if (C?) then A else B) = 1` | V3509. Even when no error appears, `A` and `B` do not change |
| The inside of an option, `set Opt? = 2` | V3509 (write `set Opt = option{2}`) |
| A parameter, or a `for` variable `set I = 2` | V3509 |
| `set N %= 2` | V3100 (get the remainder with `Mod[N, 2]`) |
| Calling a `<suspends>` function on the right of an element `set`, `if (set A[0] = Wait())` | V3512 (take `V := Wait()` first) |
| `set A[0] = 2` / `set M[1] = 2` outside a failure context | V3512 |
| A failable expression on the right, `set X = B[0]` or `set A[0] = B[0]` | V3502 (take `V := B[0]` first) |

## Rules
- `set` itself does not fail (`if (set N = 1)` alone is V3513). An element `set` fails on an out-of-range index or a missing outer key of a nested map.
- `set M[K] = V` appends a new key at the end, or rewrites an existing one without moving it. `set M[K] += 1` reads the current value first, so it fails on a missing key and adds nothing.
- For an element `set` the index is evaluated before the right-hand side.
- The expression yields the assigned value (`M := (set N = 5)` gives M = 5), so `set A = set B = 3` also works.
- `set` needs the `<transacts>` effects. A function with no specifier, or with only `<decides>`, has them by default; `<computes>` and `<reads>` functions cannot use `set` (V3512).
- A `set` in a failure context is rolled back on failure. One in a `for` or `loop` body remains.
- Arrays, maps, strings, structs, tuples and options are values; classes are references. Changing an element of A after `B := A` leaves B unchanged.
- `set A[i] = v` and `set M[k] = v` take constant time regardless of size (VerseVM). `set X = large collection` copies.

### When the right-hand side changes the same variable
With `set X += F()` where F modifies X, a UEFN live session (v44.10) and a Verse runtime outside UEFN gave different results. Here `V` is 10 and `Bump()` sets `V` to 100 and returns 1.
| Code | UEFN live session | Runtime outside UEFN |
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
