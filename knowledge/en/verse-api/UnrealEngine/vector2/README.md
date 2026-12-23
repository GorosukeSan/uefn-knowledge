# vector2

> Summary: 2-dimensional vector with `float` components.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# 2-dimensional vector with `float` components.
(/UnrealEngine.com/Temporary/UI:)vector2<native><public> := struct<concrete><computes><persistable><predicts>:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `X` `@editable` | `X<native><predicts><public>:float = external {}` |  |
| `Y` `@editable` | `Y<native><predicts><public>:float = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [MakeUnitVector](MakeUnitVector.md) (extension) | Makes a unit length `vector2` pointing in the same direction of `V`. Fails if `V.IsAlmostZero[] or not V.IsFinite[]`. |
| [Length](Length.md) (extension) | Returns the length of `V`. |
| [LengthSquared](LengthSquared.md) (extension) | Returns the squared length of `V`. |
| [IsFinite](IsFinite.md) (extension) | Returns `V` if all components are finite. Fails if any of the components are not finite. |
| [IsAlmostZero](IsAlmostZero.md) (extension) | Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`. |

## Specification
| Item | Details | Basis |
|---|---|---|
| Specifier | `<concrete><computes><persistable>` | digest |
| Operators | `-V`, `V + V`, `V - V`, `V * float`, `float * V`, `V / float`, `V / V` (per component) | digest |
| Module functions | `DotProduct`-`Distance`-`DistanceSquared`-`Lerp`-`ReflectVector[]`-`IsAlmostEqual[]`-`ToString`-`ToVector2(vector2i)` (`<transacts>`) / `ToVector2i[]` | digest |
- A 2D vector mainly used in UI (position and size of `canvas_slot`, etc.). The API you use decides what the coordinates mean (whether X is right or forward).
### Packages and deprecation
- v43.12: exists in `/UnrealEngine.com/Temporary/SpatialMath`, but `@deprecated` is not in the digest.
- As of v43.12, `/Verse.org/SpatialMath` has no vector2 (it is not in the Verse digest).

## Notes
- The effects of the length functions differ from vector3: `vector2.LengthSquared` is `<reads>` (cannot be called from a function with `<computes>`), and `vector3.LengthSquared` is `<computes>`.
- The integer version is [vector2i](../vector2i/README.md). Conversions are `ToVector2` ([../SpatialMath/ToVector2.md](../SpatialMath/ToVector2.md)) and `ToVector2i[]` ([../SpatialMath/ToVector2i.md](../SpatialMath/ToVector2i.md)).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExV2Ops(A:vector2, B:vector2)<reads>:float =
    C := A + B * 2.0 - A / B
    C.Length() + DotProduct(A, B)
```
