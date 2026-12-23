# SpatialMath.CrossProduct

> Summary: Returns the right-handed cross product of `V1` and `V2`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3600}
# Returns the right-handed cross product of `V1` and `V2`.
CrossProduct<public>(V1:vector3, V2:vector3)<reads><predicts>:vector3 = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 3600}` (usable in projects uploaded with v36.00 or later)

## Specification
  - `CrossProduct`: `Forward := V1.Left*V2.Up - V1.Up*V2.Left`, `Left := V1.Up*V2.Forward - V1.Forward*V2.Up`, `Up := V1.Forward*V2.Left - V1.Left*V2.Forward`. The ordinary cross product formula with components arranged in the order (Forward, Left, Up).
  - `CrossProductLeftHanded`: an expression recalculated with the sign of `Left` flipped; the result is the same as `-CrossProduct(V1, V2)` for any input.
- Results between unit axes:
| Input | `CrossProduct` | `CrossProductLeftHanded` |
|---|---|---|
| Forward × Left | +Up | −Up |
| Left × Up | +Forward | −Forward |
| Up × Forward | +Left | −Left |
- Relation to coordinates: the vector3 of `/Verse.org` is UE's world (X forward, Y right, Z up) with Y flipped to become Left. The cross product in UE's `FVector` gives X×Y=Z, that is, Forward×Right=Up, and rewritten with Left it is Forward×Left=−Up. Therefore **the one that gives the same direction as UE (the /UnrealEngine.com version `CrossProduct`) is `CrossProductLeftHanded`**. This is derived from the formula (the determinant of `diag(1,-1,1)` is −1); the two have not been compared side by side in the editor.
- Parallel or identical vectors give (0,0,0). It does not check for the zero vector (it does not fail).
- **Partially verified** (UEFN, in the editor): Forward×Left is +Up with `CrossProduct` and −Up with `CrossProductLeftHanded`.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Forward × Left with two functions` → `cross={Forward = 0.000000, Left = 0.000000, Up = 1.000000} leftHanded={Forward = 0.000000, Left = 0.000000, Up = -1.000000}`

## Notes
- When porting from UE (X/Y/Z) code, the one with the same orientation as UE's `CrossProduct` is [CrossProductLeftHanded](CrossProductLeftHanded.md). Replacing it directly with `CrossProduct` reverses the normal direction.
- `/UnrealEngine.com` version: [UnrealEngine/SpatialMath/CrossProduct](../../UnrealEngine/SpatialMath/CrossProduct.md) (formulas for X/Y/Z).
- The result is not normalized. If you use it as a surface normal, multiply by `MakeUnitVector()` ([MakeUnitVector](../vector3/MakeUnitVector.md) gives NaN for the zero vector).

## Example
```verse
using { /Verse.org/SpatialMath }

# 前方向 Forward と横方向 Side から、上向きの法線を作る
UpNormal(Forward:vector3, Side:vector3)<reads>:vector3 =
    CrossProduct(Forward, Side)          # Forward×Left = +Up

# UE の X/Y/Z と同じ向きの外積が欲しいとき
UeStyleCross(A:vector3, B:vector3)<reads>:vector3 =
    CrossProductLeftHanded(A, B)         # = -CrossProduct(A, B)
```
