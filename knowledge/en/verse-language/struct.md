# struct

> Summary: A `struct` is a value type holding data only, copied on assignment and argument passing. It has no methods, no `var` fields and no inheritance.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
name := struct:
    X:int = 0

pair := struct{X:int = 0, Y:int = 0}
```

## Rules
| Code | Result |
|---|---|
| Method / `var` field / inheritance `struct(a)` | V3603 / V3607 / V3595 |
| A field containing itself (`Next:?p`) | V3583 |
| Defined inside a function | V3502 |
| `=` on a struct holding a class field | V3509 |
| `set P.X = 5` on `var P:p` | V3509 for a plain `struct`, passes with `struct<computes>` |
| Module-level constant `A:[]p = array{p{X := 1}}` | V3512 for a plain `struct`, passes with `struct<computes>` |

- An empty `struct{}` and a parametric struct (`box(t:type) := struct:`) are allowed.
- Comparable with `=` when all fields are comparable.
- Use it for data such as coordinates or settings that the receiver should not change. To share modifications use a [class](class.md).

## Observed behaviour
Checked in a UEFN live session (v44.10) (Verified).
- Changing S1 after `S2 := S1` leaves S2 unchanged.
- A class reference stored in a struct is shared.

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

grid_pos := struct<computes>:
    X:int = 0
    Y:int = 0

Origin:grid_pos = grid_pos{}

# Returns a new value instead of mutating the argument
MoveRight(P:grid_pos)<computes>:grid_pos =
    grid_pos{X := P.X + 1, Y := P.Y}

Run()<transacts>:int =
    var P:grid_pos = Origin
    set P = MoveRight(P)
    set P.Y = 4
    P.X + P.Y
```

## Common mistakes
- Modifying a copy and expecting the original array or map to change.
- Trying to give it methods. Write extension functions outside.

## Related
- [class](class.md) / [tuple](tuple.md) / [set](set.md) / [comparable](comparable.md) / [persistable](persistable.md)
