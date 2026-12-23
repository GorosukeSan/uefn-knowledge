# vector3

> Summary: 3-dimensional vector with `float` components.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# 3-dimensional vector with `float` components.
(/UnrealEngine.com/Temporary/SpatialMath:)vector3<native><public> := struct<concrete><computes><persistable>:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `X` `@editable` | `X<native><predicts><public>:float = external {}` |  |
| `Y` `@editable` | `Y<native><predicts><public>:float = external {}` |  |
| `Z` `@editable` | `Z<native><predicts><public>:float = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [MakeUnitVector](MakeUnitVector.md) (extension) | Makes a unit length `vector3` pointing in the same direction of `V`. Fails if `V.IsAlmostZero[] or not V.IsFinite[]`. |
| [Length](Length.md) (extension) | Returns the length of `V`. |
| [LengthSquared](LengthSquared.md) (extension) | Returns the squared length of `V`. |
| [LengthXY](LengthXY.md) (extension) | Returns the length of `V` as if `V.Z = 0.0`. |
| [LengthSquaredXY](LengthSquaredXY.md) (extension) | Returns the squared length of `V` as if `V.Z = 0.0`. |
| [IsFinite](IsFinite.md) (extension) | Returns `V` if all components are finite. Fails if any of the components are not finite. |
| [IsAlmostZero](IsAlmostZero.md) (extension) | Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`. |

## Specification
| Item | Details | Basis |
|---|---|---|
| Operators | `-V`, `V + V`, `V - V`, `V * V` (per component), `V * float`, `float * V`, `V / float`, `V / V` (per component) | digest |
| Module functions | `DotProduct`, `CrossProduct`, `Distance`, `DistanceSquared`, `DistanceXY`, `DistanceSquaredXY`, `Lerp`, `ReflectVector[]`, `IsAlmostEqual[]`, `ToString` | digest ([../SpatialMath/README.md](../SpatialMath/README.md)) |
- The unit is cm (UE world coordinates). The coordinate system is X forward, Y right, Z up (UE's left-handed system).
### Correspondence with `/Verse.org/SpatialMath`
| This one | `/Verse.org/SpatialMath` ([../../Verse/vector3/README.md](../../Verse/vector3/README.md)) |
|---|---|
| X (forward) | Forward |
| Y (right) | -Left (opposite sign) |
| Z (up) | Up |
| `LengthXY` / `LengthSquaredXY` | `LengthForwardLeft` / `LengthSquaredForwardLeft` |
### Deprecated

## Notes
- `CrossProduct` follows the component formulas (`X = V1.Y*V2.Z - V1.Z*V2.Y` …). In the left-handed system with X forward, Y right, Z up, `CrossProduct(forward, right)` = up ((1,0,0)×(0,1,0) = (0,0,1)).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExV3(A:vector3, B:vector3)<computes>:float =
    C := A * B + A * 2.0 - B / 3.0
    C.LengthSquared()
```
