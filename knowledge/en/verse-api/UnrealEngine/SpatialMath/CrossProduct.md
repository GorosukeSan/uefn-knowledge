# SpatialMath.CrossProduct

> Summary: Returns the cross product of `V1` and `V2`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Returns the cross product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)CrossProduct<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Specification
- The axes follow UE: X = forward, Y = right, Z = up (left-handed), so `X × Y = Z` is "forward × right = up".
- v43.12: X×Y=(0,0,1), Y×X=(0,0,-1), X×X=0.

## Behavior in the editor
- v44.00: `X×Y / Y×X / X×X` → `XxY=(X=0.000000,Y=0.000000,Z=1.000000) YxX=(X=0.000000,Y=0.000000,Z=-1.000000) XxX=(X=0.000000,Y=0.000000,Z=0.000000)`

## Notes
- `FromVector3(CrossProduct(A, B))` gives the same result as [CrossProductLeftHanded](../../Verse/SpatialMath/CrossProductLeftHanded.md)`(FromVector3(A), FromVector3(B))` of `/Verse.org/SpatialMath` (matches the in-editor record).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
# 3 点の面の法線（単位ベクトル）。3 点が一直線なら失敗
TriangleNormal(P0:vector3, P1:vector3, P2:vector3)<reads><decides>:vector3 =
    CrossProduct(P1 - P0, P2 - P0).MakeUnitVector[]
```
