# UI.ReflectVector

> Summary: Makes a `vector2` by inverting the `SurfaceNormal` component of `Direction`. Fails if `not SurfaceNormal.MakeUnitVector[]`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by inverting the `SurfaceNormal` component of `Direction`.
# Fails if `not SurfaceNormal.MakeUnitVector[]`.
(/UnrealEngine.com/Temporary/UI:)ReflectVector<public>(Direction:(/UnrealEngine.com/Temporary/UI:)vector2, SurfaceNormal:(/UnrealEngine.com/Temporary/UI:)vector2)<decides><reads>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Reflect (1,-1) with normal (0,1) / (0,0) / (0,2)` → `down_on_floor=(X=1.000000,Y=1.000000) zeroNormal=fail longNormal=(X=1.000000,Y=1.000000)`
- Verified (v44.00, in the editor; matches hand calculation): `Compare the vector2 functions and operators with hand calculation` → `distance=1 distance2=1 dot=1 add=11 sub=11 mul=11 div=11 neg=11 lerp=11 reflect=11 toString={x=3.000000,y=-4.000000}`

## Specification (declarations)
- The normal's length is automatically normalized to 1 (in the editor: normals (0,1) and (0,2) give the same result).

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

Bounce(Direction:vector2, Normal:vector2)<reads>:vector2 =
    # 法線が 0 ベクトルなどのときは反射せず元の向きを返す
    if (Reflected := ReflectVector[Direction, Normal]):
        Reflected
    else:
        Direction
```
