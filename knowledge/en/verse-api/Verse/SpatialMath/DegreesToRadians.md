# SpatialMath.DegreesToRadians

> Summary: Returns radians from `Degrees`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Returns radians from `Degrees`.
DegreesToRadians<public>(Degrees:float)<reads><predicts>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Specification
- It does not clamp to a range (720 degrees → 4π, 3π → 540 degrees). Negative values are also kept as they are.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `DegreesToRadians(180), RadiansToDegrees(π)` → `3.141593 180.000000`

## Notes
- Degrees versions of rotation functions such as `MakeRotationDegrees` use this function internally ([rotation](../rotation/README.md)).
- `/UnrealEngine.com` version: [UnrealEngine/SpatialMath/DegreesToRadians](../../UnrealEngine/SpatialMath/DegreesToRadians.md).

## Example
```verse
using { /Verse.org/SpatialMath }

HalfTurn()<reads>:float = DegreesToRadians(180.0)      # PiFloat
AngleDeg(Rad:float)<reads>:float = RadiansToDegrees(Rad)
```
