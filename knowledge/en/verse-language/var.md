# var

> Summary: `var Name:type = initial` defines a changeable variable or field. `X := expr` is an immutable binding. Change values with [set](set.md).
> Applies to: UEFN v44.00

## Syntax
```verse
X := 5
var N:int = 0
```

## Rules
| Code | Result |
|---|---|
| `set` on a binding or parameter without `var` | V3509 |
| `var N := 0` (no type) | V3515 |
| Local `var N:int` (no initial value) | V3601 (fine as a class field; pass it with `c{N := 1}`) |
| On a parameter, `F(var N:int)` | V3502 (copy it: `var M:int = N`) |
| Local `var<internal> N:int = 0` | V3641 (write access is for fields only) |
| Module-level `var N:int = 0` | V3502 (only [weak_map](weak_map.md) is allowed) |
| `var` field in a struct | V3607 |
| `var` field in a `class<computes>` | V3512 |
| Inner `var` with an outer name | V3532 |

- A field can set read and write access separately, `var<private> X<public>:int = 0` ([private](private.md)). Interfaces may have `var` fields too.
- It can also be defined in an `if` condition or `for` parentheses.
- Arrays, maps, strings, structs, tuples and options are values; classes are references.
- Defining is the allocates effect; reading is reads.
- Reading, `.Length` and element reads do not copy (VerseVM).
- Do not use `var` for values that never change. Keep shared mutable state in class fields.

## Samples
(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }

scores := class:
    var Total:int = 0
    var ByName:[string]int = map{}

    Add(Name:string, Points:int)<transacts>:void =
        set Total += Points
        Old := ByName[Name] or 0
        if (set ByName[Name] = Old + Points) {}
```

## Common mistakes
- Writing `N := 1` to change a var (redefinition, V3653; `N:int = 1` with a type is V3532).

## Related
- [set](set.md) / [class](class.md) / [struct](struct.md) / [effects](effects.md)
