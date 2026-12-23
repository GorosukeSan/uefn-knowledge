# Easing.EaseIn

> Summary: Ease-in interpolation function. `EaseIn` animations start slow, then speed up towards the end.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse/Easing`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# Ease-in interpolation function. `EaseIn` animations start slow, then speed up towards the end.
EaseIn<native_callable><public>(Value:float)<reads>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Behavior in the editor
- Partially verified (v44.00, in the editor): `EaseIn(0.25), (0.5)` → `0.093465 0.315357`

## Notes
- `EaseIn` becomes 0 when given 1.5 (UEFN, in the editor).

## Example
```verse
Slide(T:float)<reads>:float = EaseIn(Max(0.0, Min(1.0, T)))
```
