# Easing.CubicBezier

> Summary: Make a cubic bezier interpolation function.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse/Easing`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# Make a cubic bezier interpolation function.
CubicBezier<native><public>(X1:float, Y1:float, X2:float, Y2:float)<converges>:type {_(:float)<reads>:float}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<converges>`: A pure computation that always terminates
- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Evaluate CubicBezier(0,0,1,1) and (0.25,0.1,0.25,1.0) at 0.25 (compare with Ease)` → `linearLike(0.25)=0.250000 easeLike(0.25)=0.408511 vsEase=0.408511`

## Example
```verse
Curve()<computes>:type{_(:float)<reads>:float} = CubicBezier(0.5, -3.0, 0.5, 4.0)
Sample(F:type{_(:float)<reads>:float}, T:float)<reads>:float = F(Max(0.0, Min(1.0, T)))
```
