# struct

> Summary: A `struct` is a value type holding data only, copied on assignment and argument passing. It has no methods, no `var` fields and no inheritance.
> Applies to: UEFN v44.10

## Syntax
```verse
name := struct:
    X:int = 0

pair := struct{X:int = 0, Y:int = 0}
```

## Rules
| Code | Result |
|---|---|
| Method / `var` field | V3603 / V3607 |
| Inheritance `struct(a)`, implementing an interface | V3595 |
| A field containing itself (`Next:?p`, `Children:[]p`, or through another struct) | V3583 |
| Defined inside a function | V3502 |
| A `<constructor>` function that creates a struct | V3502. Return it from an ordinary function |
| Casting with `p[X]` | V3509 |

Add `<computes>` to a struct whose fields you want to modify in place, or that you use in module-level constants.

| Code | `struct` | `struct<computes>` |
|---|---|---|
| `set P.X = 5` on `var P:p`, `set A[0].X = 5` on `var A:[]p` | V3509 | Compiles |
| Module-level constant `A:[]p = array{p{X := 1}}` | V3512 | Compiles |
| `set P.X = 5` on `P := p{}` without `var` | V3509 | V3509 |
| A field `C:c = c{}`, where `c` is a class with no specifier | Compiles | V3512. Compiles if `c` is `class<computes>` |

- An empty `struct{}` and a parametric struct (`box(t:type) := struct:`) are allowed.
- The specifiers allowed are `<concrete>`, `<persistable>` and effects such as `<computes>`. `<unique>`, `<castable>`, `<abstract>` and `<final>` are V3596.
- For a shape that contains itself (a tree or a list), use a [class](class.md).
- Use it for data such as coordinates or settings that the receiver should not change. To share modifications use a [class](class.md).

## Comparison
When every field is comparable, structs compare with `=` and can be map keys. Values with equal contents are equal even if created separately. A struct with an array or map field compares with `=` but cannot be a map key (V3502).

| Field | Comparable |
|---|---|
| int, float, string, enum, a comparable struct | Yes |
| A class with `<unique>` | Yes (same instance) |
| A class without `<unique>`, a function type `type{_():void}` | No (V3509) |

## Observed behaviour
The following hold in a UEFN live session (v44.10).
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
- Trying to give it methods. Write extension functions outside, such as `(P:p).Double()<computes>:int = P.X * 2`.

## Related
- [class](class.md) / [tuple](tuple.md) / [set](set.md) / [comparable](comparable.md) / [persistable](persistable.md)
