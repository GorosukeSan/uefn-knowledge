# local (the `(local:)` qualifier)

> Summary: Put `(local:)` on a parameter or local name to distinguish it from the same name outside (such as a field). `local` itself is a reserved word (V3514).
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
F((local:)X:int):int = (local:)X
(local:)Y := 1
```

## Rules
| Item | Result |
|---|---|
| Where it goes | Parameters and local definitions inside a function (also inside `block`) |
| On a class field | V3612 "You can only use (local:) in a function" |
| Parameter with a field's name, without `(local:)` | V3588 / V3532 |
| Referring to each | `(local:)X` and `Self.X` |
| `local := 1` | V3514 (reserved word) and V3672 |

Parameter names in the digest use `(local:)` too. It keeps your code from clashing with names added to the standard library later (Official docs). Prefer a more specific name first, and use this when you cannot.

## Observed behaviour
- `(local:)Y := X` passes a UEFN build (Build-verified, v44.10).

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

player_score := class:
    var Score:int = 0

    SetScore((local:)Score:int)<transacts>:void =
        set Self.Score = (local:)Score
```

## Common mistakes
- Putting `(local:)` on a field (V3612).
- Naming a variable `local` (V3514).

## Related
- [Self](self.md) / [using](using.md)
- [Inheritance and override rules](../uefn/01_VerseLanguage/InheritanceAndOverride.md) / [Name resolution and modules](../uefn/01_VerseLanguage/NameResolutionAndModules.md)
