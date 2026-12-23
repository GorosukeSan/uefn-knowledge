# SpatialMath.CrossProductLeftHanded

> Summary: Returns the left-handed cross product of `V1` and `V2`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Returns the left-handed cross product of `V1` and `V2`.
CrossProductLeftHanded<public>(V1:vector3, V2:vector3)<reads><predicts>:vector3 = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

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
- Partially verified (v44.00, in the editor): `CrossProductLeftHanded of unit axes (F×L, L×U, U×F)` → `FxL=(L=0.000000,U=-1.000000,F=0.000000) LxU=(L=0.000000,U=0.000000,F=-1.000000) UxF=(L=-1.000000,U=0.000000,F=0.000000)`
- Partially verified (v44.00, in the editor): `Compare F×L with CrossProduct / between parallel vectors` → `lh=(L=0.000000,U=-1.000000,F=0.000000) rh=(L=0.000000,U=1.000000,F=0.000000) parallel=(L=0.000000,U=0.000000,F=0.000000)`

## Notes
- Unlike `CrossProduct`, `@available` is not attached (it can be used in projects with older uploads).
- Between parallel vectors it gives the zero vector (also `parallel=(0,0,0)` in the editor).
- The `/UnrealEngine.com` version is [UnrealEngine/SpatialMath/CrossProduct](../../UnrealEngine/SpatialMath/CrossProduct.md).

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
