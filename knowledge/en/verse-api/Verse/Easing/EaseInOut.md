# Easing.EaseInOut

> Summary: Ease-in-out interpolation function. `EaseInOut` animations are similar to `Ease` but the start and end animation speed is symmetric.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse/Easing`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# Ease-in-out interpolation function. `EaseInOut` animations are similar to `Ease` but the start and end animation speed is symmetric.
EaseInOut<native_callable><public>(Value:float)<reads>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Behavior in the editor
- Partially verified (v44.00, in the editor): `EaseInOut(0.25), (0.5)` → `0.129162 0.500000`

## Specification
- The difference from the result of `CubicBezier(0.42, 0.0, 0.58, 1.0)` is 0 (UEFN, in the editor).

## Example
```verse
Smooth(A:float, B:float, T:float)<reads>:float = A + (B - A) * EaseInOut(Max(0.0, Min(1.0, T)))
```
