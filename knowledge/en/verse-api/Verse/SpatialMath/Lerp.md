# SpatialMath.Lerp

> Summary: Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite. Returns `From*(1 - Parameter) + To*Parameter`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite.
# Returns `From*(1 - Parameter) + To*Parameter`.
(/Verse.org/SpatialMath:)Lerp<public>(From:vector3, To:vector3, Parameter:float)<reads><predicts>:vector3 = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Specification
- It does not restrict the range of `Parameter`. `P < 0` and `P > 1` extend the line (extrapolation).
- Because it has the form `LerpStable`, it is exactly `To` at `P = 1.0` and exactly `From` at `P = 0.0`.
- It assumes the arguments are finite (from the digest description). With `P = Inf`, it is `From*(−Inf) + To*Inf`, and even identical components give NaN.
- The effect is `<reads>`.
- `/Verse.org/SpatialMath`'s `Lerp` exists only in the vector3 version (v43.12 digest). For rotation interpolation, use [Slerp](Slerp.md). The float version is `Lerp` of `/Verse.org/Verse`.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(0,0,0)→(0,10,0) by 0.3` → `{Forward = 0.000000, Left = 0.000000, Up = 3.000000}`

## Notes
- If you pass a time ratio from an animation, it overshoots when it goes above 1 after a delay. If needed, `Clamp(T, 0.0, 1.0)` it before passing it (see the example).
- The `/UnrealEngine.com` version is [UnrealEngine/SpatialMath/Lerp](../../UnrealEngine/SpatialMath/Lerp.md).

## Example
```verse
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

# 0〜1 の外に出ないように丸めてから補間する
LerpClamped(From:vector3, To:vector3, T:float)<reads>:vector3 =
    Lerp(From, To, Clamp(T, 0.0, 1.0))
```
