# SpatialMath.ReflectVector

> Summary: Makes a `vector3` by inverting the `SurfaceNormal` component of `Direction`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Makes a `vector3` by inverting the `SurfaceNormal` component of `Direction`.
ReflectVector<public>(Direction:vector3, SurfaceNormal:vector3)<reads><predicts>:vector3 = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Specification
- The normal is normalized internally, so a normal of length 2 gives the same result. Reversing the normal direction (`+Up` / `-Up`) also gives the same result.
- If the normal is the zero vector, dividing by `L = 0` gives NaN in all 3 components. It is not `<decides>`, so it does not fail.
- The digest description is "flips the component of `SurfaceNormal`", meaning that only the component in the normal direction of `Direction` changes sign.
- The effect is `<reads>`.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Reflect (Up -1, Fwd 1) about an Up normal` → `{Forward = 1.000000, Left = 0.000000, Up = 1.000000}`
- Verified (v44.00, in the editor; agrees with hand calculations such as the formula D - 2(D·N)N): `Compare ReflectVector with D - 2(D·N)N. Angle and vector of the identity rotation; -V and 0 - V` → `reflect=1 identity vector=1 angle=1 neg=1`

## Notes
- The `/UnrealEngine.com` version [ReflectVector](../../UnrealEngine/SpatialMath/ReflectVector.md) is `<decides>` and fails if the normal cannot be normalized (nearly 0 or non-finite). The `/Verse.org` version does not fail and returns NaN, so if the normal can become 0, check first with [IsAlmostZero](../vector3/IsAlmostZero.md).

## Example
```verse
using { /Verse.org/SpatialMath }

# 床（法線 Up）で跳ね返す。法線の長さは 1 でなくてよいが、0 ベクトルは NaN になる
Bounce(Velocity:vector3)<reads>:vector3 =
    ReflectVector(Velocity, vector3{Up := 1.0})
```
