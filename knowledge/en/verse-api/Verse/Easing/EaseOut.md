# Easing.EaseOut

> Summary: Ease-out interpolation function. `EaseOut` animations start fast, then slow down towards the end.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse/Easing`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# Ease-out interpolation function. `EaseOut` animations start fast, then slow down towards the end.
EaseOut<native_callable><public>(Value:float)<reads>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Behavior in the editor
- v44.00: `EaseOut(0.25), (0.5)` → `0.378138 0.684643`

## Example
```verse
Decelerate(T:float)<reads>:float = EaseOut(Max(0.0, Min(1.0, T)))
```
