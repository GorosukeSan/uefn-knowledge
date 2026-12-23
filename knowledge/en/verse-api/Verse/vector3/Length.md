# vector3.Length

> Summary: Returns the length of `V`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Returns the length of `V`.
(V:vector3).Length<public>()<reads><predicts>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Extension function: call `X.Length(...)` on a value of `vector3`

## Specification
- In the `/UnrealEngine.com` version, the horizontal versions are named `LengthXY` / `LengthSquaredXY` (→ [UnrealEngine/vector3](../../UnrealEngine/vector3/README.md)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Length / LengthSquared / LengthForwardLeft of (3,12,4)` → `13.000000 sq=169.000000 fl=5.000000`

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
