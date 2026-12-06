# roly_poly.SetHealth

> Summary: Sets the health state of the Roly Poly to 'Health'. * Health state will be clamped between 1.0 and 'GetMaxHealth'. * Health state cannot be directly set to 0.0. To eliminate the Roly Poly, use the 'Dismiss' function on the spawner instead.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the health state of the Roly Poly to 'Health'.
# * Health state will be clamped between 1.0 and 'GetMaxHealth'.
# * Health state cannot be directly set to 0.0. To eliminate the Roly Poly, use the 'Dismiss' function on the spawner instead.
SetHealth<override>(Health:float)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Notes
- Health cannot be set directly to 0.0. To defeat, use `Dismiss` on the spawner side.
