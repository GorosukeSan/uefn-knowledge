# Easing.Linear

> Summary: Linear interpolation function. `Linear` animations move at a constant speed.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse/Easing`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# Linear interpolation function. `Linear` animations move at a constant speed.
Linear<native_callable><public>(Value:float)<reads><predicts>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Linear(0.25), (1.5), (-0.5)` → `0.250000 1.500000 -0.500000`

## Example
```verse
Blend(A:float, B:float, T:float)<reads>:float = A + (B - A) * Linear(T)
```
