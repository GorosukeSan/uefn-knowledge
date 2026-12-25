# local (the `(local:)` qualifier)

> Summary: Put `(local:)` on a parameter or local name to distinguish it from the same name outside (such as a field). `local` itself is a reserved word (V3514).
> Applies to: UEFN v44.10

## Syntax
```verse
F((local:)X:int):int = (local:)X
(local:)Y := 1
```

## Rules
| Item | Result |
|---|---|
| Where it goes | Parameters and local definitions inside a function (also inside `block`), `var (local:)X:int = 1`, `for ((local:)I := 0..3)` |
| Clash with a class field or a module-level constant | `(local:)` resolves it |
| Clash with a local of an outer block in the same function | Still V3532; rename it |
| Declared `(local:)X`, then written as plain `X` | V3588 when the name clashes (qualify each use too). Passes when nothing clashes |
| On a named parameter, `?(local:)X:int` | V3552 |
| On a class field | V3612 "You can only use (local:) in a function" |
| Parameter with a field's name, without `(local:)` | V3588 / V3532 |
| Referring to each | `(local:)X` and `Self.X` |
| `local := 1` | V3514 (reserved word). Using that `local` afterwards adds V3672 |

Parameter names in the digest use `(local:)` too. The official documentation presents it as a way to avoid clashing with names added to the standard library later. Prefer a more specific name first, and use this when you cannot.

## Observed behaviour
- `(local:)Y := X` passes a UEFN build (v44.10).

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
