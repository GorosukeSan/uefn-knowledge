# SpatialMath.FromTransform

> Summary: Util function for converting a `transform` from /UnrealEngine.com/Temporary/SpatialMath to a `transform` from /Verse.org/SpatialMath.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a `transform` from /UnrealEngine.com/Temporary/SpatialMath to a `transform` from /Verse.org/SpatialMath.
FromTransform<public>(InTransform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<reads>:(/Verse.org/SpatialMath:)transform = external {}

@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a `transform` from /Verse.org/SpatialMath to a `transform` from /UnrealEngine.com/Temporary/SpatialMath.
FromTransform<public>(InTransform:(/Verse.org/SpatialMath:)transform)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 3400}` (usable in projects uploaded with v34.00 or later)

## Specification
- Units are not changed (both are cm, and the scale stays a ratio). There is no angle unit conversion either (a rotation is passed as a quaternion).
- UE is X = forward, Y = right, Z = up; /Verse.org uses Left / Up / Forward (LUF). Right and left are opposite, so the sign of Y is flipped for positions.
- Partially verified (v43.12, in the editor): translation (1,2,3), Yaw 90, scale (1,2,3) → T=(L=-2,U=3,F=1), S=(L=2,U=3,F=1), and the rotation stays Yaw 90.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `FromTransform of a legacy transform with translation (1,2,3), Yaw90 and scale (1,2,3)` → `T=(L=-2.000000,U=3.000000,F=1.000000) S=(L=2.000000,U=3.000000,F=1.000000) rot:ypr=(90.000000,0.000000,0.000000) fwd=(L=-1.000000,U=0.000000,F=0.000000)`

## Notes
- Use it when passing a UE-side transform such as `creative_device.GetTransform()` to Scene Graph (`entity.SetGlobalTransform` etc.).
- Corresponding types: [transform (UE)](../transform/README.md) / [transform in /Verse.org](../../Verse/transform/README.md).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/SpatialMath }
ToVerseTransform(T:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<reads>:(/Verse.org/SpatialMath:)transform = FromTransform(T)
ToUETransform(T:(/Verse.org/SpatialMath:)transform)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)transform = FromTransform(T)
```
