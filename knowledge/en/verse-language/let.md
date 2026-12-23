# let (intermediate values inside an archetype)

> Summary: `let` is a clause inside an archetype (`type{...}`) that declares intermediate values used by the fields. It cannot be used in a function body or at module level (V3502 / V3560).
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
p{let{A := 2}, X := A, Y := A * 2}

p:
    let:
        A := 2
    X := A
```

## Rules
| Item | Result |
|---|---|
| Where it works | Only as an argument of an archetype |
| `let:` in a function body | V3502 |
| `let:` at module level | V3560 |
| What may go inside | Definitions only (`let{ 1 + 1 }` is V3560) |
| Name visibility | Later fields of the same archetype (any number of times). From outside: V3506 |
| The created value | `let` is not a field, so nothing of it remains |

Both the braced and the indented forms work. Use it when several fields share one computed value or an expression gets long. Binding a local before the archetype is also fine.

## Observed behaviour
- The form `p: let: T := 2` passes a UEFN build (Build-verified, v44.10).

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

square := class:
    Side:int = 0
    Area:int = 0

MakeSquare(S:int)<transacts>:square =
    square:
        let:
            Doubled := S * 2
        Side := Doubled
        Area := Doubled * Doubled

AreaOf()<transacts>:int =
    MakeSquare(3).Area
```

## Common mistakes
- Writing `let` in a function as in other languages (V3502). Locals are written `X := expression`.
- Using a `let` name afterwards (V3506).
- Putting a plain expression inside `let` (V3560).

## Related
- [archetype](archetype.md) / [class](class.md) / [var](var.md)
