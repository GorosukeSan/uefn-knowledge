# SpatialMath.RadiansToDegrees

> Summary: Returns degrees from `Radians`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Returns degrees from `Radians`.
RadiansToDegrees<public>(Radians:float)<reads><predicts>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Specification
- It does not clamp to a range (720 degrees → 4π, 3π → 540 degrees). Negative values are also kept as they are.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RadiansToDegrees of PiFloat, 1.0, -PiFloat/2, 3PiFloat (is it wrapped into a range?)` → `pi=180.000000 one=57.295780 negHalfPi=-90.000000 threePi=540.000000`

## Notes
- If you want to fit angles into -180 to 180, normalize them yourself.
- The `/UnrealEngine.com` version is [UnrealEngine/SpatialMath/RadiansToDegrees](../../UnrealEngine/SpatialMath/RadiansToDegrees.md).

## Example
```verse
using { /Verse.org/SpatialMath }

HalfTurn()<reads>:float = DegreesToRadians(180.0)      # PiFloat
AngleDeg(Rad:float)<reads>:float = RadiansToDegrees(Rad)
```
