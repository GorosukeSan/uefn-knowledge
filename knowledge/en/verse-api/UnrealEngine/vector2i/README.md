# vector2i

> Summary: 2-dimensional vector with `int` components.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# 2-dimensional vector with `int` components.
(/UnrealEngine.com/Temporary/UI:)vector2i<native><public> := struct<concrete><computes><persistable><predicts>:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `X` `@editable` | `X<native><predicts><public>:int = external {}` |  |
| `Y` `@editable` | `Y<native><predicts><public>:int = external {}` |  |

## Specification
| Item | Details | Basis |
|---|---|---|
| Specifier | `<concrete><computes><persistable>` | digest |
| Operators | `-V`, `V + V`, `V - V`, `V * int`, `int * V` | digest |
| Module functions | `DotProduct` (returns int)`Equals[]` (succeeds if all components are equal) / `ToString`-`ToVector2` (`<transacts>`) / `ToVector2i[]` | digest |
- There are no extension functions (`Length` etc.). When you need the length, convert to float with `ToVector2`.
### Packages and deprecation
- v43.12: `/UnrealEngine.com/Temporary/SpatialMath`, no `@deprecated`.
- As of v43.12, there is no type corresponding to `/Verse.org`.

## Notes
- Multiplication is int only. For division or float multiples, `ToVector2` first.
- Related: [vector2](../vector2/README.md), [../SpatialMath/DotProduct.md](../SpatialMath/DotProduct.md), [../SpatialMath/Equals.md](../SpatialMath/Equals.md).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExV2i(A:vector2i)<transacts>:vector2 =
    B := A * 2 + (-A)
    ToVector2(B)
```
