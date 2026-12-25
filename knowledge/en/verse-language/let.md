# let (intermediate values inside an archetype)

> Summary: `let` is a clause inside an archetype (`type{...}`) that declares intermediate values used by the fields. It cannot be used in a function body or at module level (V3502 / V3560).
> Applies to: UEFN v44.10

## Syntax
```verse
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
| Using the name in a field before the `let`, `c{X := A, let{A := 2}}` | V3506 |
| Reading a field inside `let`, `c{X := 1, let{A := X}}` | V3506 (name the value in `let` first, then use it for both fields) |
| Several in a row, `let{A := 2}, let{B := A + 1}`, or with a type, `let{A:int = 2}` | Passes |
| A failable expression, `let{V := Items[0]}` | Passes in a `<decides>` function or failure context |
| In a `<constructor>` function, or a struct archetype | Passes |
| `array{let{A := 1}, A}` | V3502 (classes and structs only) |
| Calling a `<suspends>` function inside `let` | V3512 |
| Evaluation | Fields and `let` clauses run in the order written |
| The created value | `let` is not a field, so nothing of it remains |

Both the braced and the indented forms work. Use it when several fields share one computed value or an expression gets long. Binding a local before the archetype is also fine.

## Observed behaviour
- The form `p: let: T := 2` passes a UEFN build (v44.10).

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
