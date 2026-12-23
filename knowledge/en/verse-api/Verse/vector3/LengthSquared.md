# vector3.LengthSquared

> Summary: Returns the squared length of `V`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Returns the squared length of `V`.
(V:vector3).LengthSquared<public>()<computes><predicts>:float = external {}
```

## Properties (from the declaration)
- `<computes>`: pure computation
- Extension function: call `X.LengthSquared(...)` on a value of `vector3`

## Specification
- In the `/UnrealEngine.com` version, the horizontal versions are named `LengthXY` / `LengthSquaredXY` (→ [UnrealEngine/vector3](../../UnrealEngine/vector3/README.md)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(3,4,12).LengthSquared()` → `169.000000`

## Notes
- To compare only lengths, compare `LengthSquared()` and `R * R` (no `Sqrt` is needed, and it can be written with `<computes>`).

## Example
```verse
using { /Verse.org/SpatialMath }

Speed(V:vector3)<reads>:float = V.Length()
SpeedSq(V:vector3)<computes>:float = V.LengthSquared()          # <computes> から呼べる
GroundSpeed(V:vector3)<reads>:float = V.LengthForwardLeft()
GroundSpeedSq(V:vector3)<reads>:float = V.LengthSquaredForwardLeft()   # こちらは <reads>
```
