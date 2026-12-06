# SpatialMath.FromVector3

> Summary: Util function for converting a translation/position `vector3` from /UnrealEngine.com/Temporary/SpatialMath to a `vector3` from /Verse.org/SpatialMath.
> Applies to: UEFN v44.00 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# /UnrealEngine.com/Temporary/SpatialMath
@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a translation/position `vector3` from /UnrealEngine.com/Temporary/SpatialMath to a `vector3` from /Verse.org/SpatialMath.
FromVector3<public>(InVector3:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/Verse.org/SpatialMath:)vector3 = external {}

@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a translation/position `vector3` from /Verse.org/SpatialMath to a `vector3` from /UnrealEngine.com/Temporary/SpatialMath.
FromVector3<public>(InVector3:(/Verse.org/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

## Arguments and return values
- For positions and directions (swaps the axes and converts signs). For a value that is only a magnitude (scale), use `FromScalarVector3` (does not flip the sign).

## Specification
- Units are not changed (both are cm).
- UE uses X=forward, Y=right, Z=up (left-handed); /Verse.org uses Left / Up / Forward (LUF). Because right and left are reversed, the sign of Y flips.
- Partially verified (v43.12, in the editor, and "placing the device at Y=800 gives Left=-800" below): UE (1,2,3) → (L=-2,U=3,F=1), Verse (L=1,U=2,F=3) → (X=3,Y=-1,Z=2).

## Behavior in the editor (v43.12, build)
| Style | Result |
|---|---|
| In a file that has `using` for both, with all types fully qualified, `FromVector3(V)` | Passes. It worked (character and device positions could be converted to the Scene Graph side) |

## Example (verified (v43.12, in the editor))
Put the conversion in a separate file, and in the main file only `using` `/Verse.org/SpatialMath`.
```verse
# spatial_conversion.verse
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/SpatialMath }

ToVerseVector(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/Verse.org/SpatialMath:)vector3 = FromVector3(V)
ToUEVector(V:(/Verse.org/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = FromVector3(V)
ToVerseTransform(T:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<reads>:(/Verse.org/SpatialMath:)transform = FromTransform(T)
```
```verse
# 本体（/Verse.org/SpatialMath だけ using）
Base := ToVerseTransform(GetTransform()).Translation + vector3{Up := 600.0}
if (Char.TeleportTo[ToUEVector(Target), Char.GetTransform().Rotation]) { ... }
```

## Notes
- When the device was placed at UE coordinates (X=0, Y=800, Z=0), the converted result was (Left=-800, Up=0, Forward=0) (Y is right and Left is left, so the sign is opposite).
- Using this function for Scale makes the Y scale negative (mirrored). For scale, use [FromScalarVector3](FromScalarVector3.md).
- Corresponding types: [vector3 (UE)](../vector3/README.md) / [/Verse.org's vector3](../../Verse/vector3/README.md).
