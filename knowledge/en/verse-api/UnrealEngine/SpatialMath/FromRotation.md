# SpatialMath.FromRotation

> Summary: Util function for converting a `rotation` from /UnrealEngine.com/Temporary/SpatialMath to a `rotation` from /Verse.org/SpatialMath.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a `rotation` from /UnrealEngine.com/Temporary/SpatialMath to a `rotation` from /Verse.org/SpatialMath.
FromRotation<public>(InRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<reads>:(/Verse.org/SpatialMath:)rotation = external {}

@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a `rotation` from /Verse.org/SpatialMath to a `rotation` from /UnrealEngine.com/Temporary/SpatialMath.
FromRotation<public>(InRotation:(/Verse.org/SpatialMath:)rotation)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 3400}` (usable in projects uploaded with v34.00 or later)

## Specification
- Units are not changed (both are cm, and the scale stays a ratio). There is no angle unit conversion either (a rotation is passed as a quaternion).
- UE is X = forward, Y = right, Z = up; /Verse.org uses Left / Up / Forward (LUF). Right and left are opposite, so the sign of Y is flipped for positions.
- Partially verified (v43.12, in the editor): UE Yaw 90 (facing right) → in Verse.org `GetYawPitchRollDegrees` = (90,0,0), forward = (L=-1) (right). Verse.org Pitch 45 → (0,45,0) in UE.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Legacy Yaw90 → Verse rotation, Verse Pitch45 → legacy rotation` → `ueYaw90->verse: ypr=(90.000000,0.000000,0.000000) fwd=(L=-1.000000,U=0.000000,F=0.000000) | versePitch45->ue: ypr=(0.000000,45.000000,0.000000) rotateX=(X=0.707107,Y=0.000000,Z=0.707107)`

## Notes
- The sign convention is opposite when building from an axis and an angle: UE's [MakeRotation](MakeRotation.md) is left-handed (a positive angle around +Z turns +X → +Y, to the right), while /Verse.org's [MakeRotationRadians](../../Verse/SpatialMath/MakeRotationRadians.md) is right-handed (a positive angle around Up turns Forward → Left, to the left). The same "90 degrees to the right" is `MakeRotation(vector3{Z:=1.0}, +π/2)` in UE and `-π/2` around Up in /Verse.org.
- For the pitfalls of calling it (both `using` are needed, and the type must be qualified), see [FromVector3](FromVector3.md).
- Corresponding types: [rotation (UE)](../rotation/README.md) / [rotation in /Verse.org](../../Verse/rotation/README.md).

## Example
```verse
# 変換だけのファイル（両方を using し、型を全部修飾する）
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/SpatialMath }
ToVerseRot(R:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<reads>:(/Verse.org/SpatialMath:)rotation = FromRotation(R)
ToUERot(R:(/Verse.org/SpatialMath:)rotation)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = FromRotation(R)
```
