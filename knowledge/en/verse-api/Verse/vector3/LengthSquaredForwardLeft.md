# vector3.LengthSquaredForwardLeft

> Summary: Returns the squared length of `V` as if `V.Up = 0.0`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Returns the squared length of `V` as if `V.Up = 0.0`.
(V:vector3).LengthSquaredForwardLeft<public>()<reads><predicts>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Extension function: call `X.LengthSquaredForwardLeft(...)` on a value of `vector3`

## Specification
- In the `/UnrealEngine.com` version, the horizontal versions are named `LengthXY` / `LengthSquaredXY` (→ [UnrealEngine/vector3](../../UnrealEngine/vector3/README.md)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(L=3,U=100,F=4).LengthSquaredForwardLeft()` → `25.000000`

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
