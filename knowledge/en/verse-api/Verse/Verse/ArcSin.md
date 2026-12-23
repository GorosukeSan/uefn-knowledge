# Verse.ArcSin

> Summary: Returns the inverse sine (arcsine) of `X` as a value in radians if `-1.0 <= X <= 1.0`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the inverse sine (arcsine) of `X` as a value in radians if `-1.0 <= X <= 1.0`.
ArcSin<native><public>(X:float)<reads><predicts>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ArcSin(1), ArcSin(2)` → `1.570796 out=1.570796`

## Specification
- NaN makes both comparisons false, so it is treated as 1.0 and becomes `ArcSin(NaN) = π/2 (1.570796)`.

## Notes
- No NaN is returned for out-of-range input (also `ArcSin(2) = 1.570796` in the UEFN editor).
- NaN turns into π/2 and you cannot notice the error. If the input can become NaN, check first with `IsFinite`.
- Instead of relying on truncation, applying `Clamp(X, -1.0, 1.0)` yourself before passing the value gives the same result even if it changes to return NaN in the future.

## Example
```verse
SafeAsin(X:float)<reads>:float = ArcSin(Clamp(X, -1.0, 1.0))
```
