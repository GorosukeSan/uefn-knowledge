# roly_poly.SetMaxHealth

> Summary: Sets the maximum health state of the Roly Poly. * MaxHealth will be clamped between 1.0 and 9999.0. * Current health state will be scaled up or down based on the scale difference between the old and new MaxHealth state.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Sets the maximum health state of the Roly Poly.
# * MaxHealth will be clamped between 1.0 and 9999.0.
# * Current health state will be scaled up or down based on the scale difference between the old and new MaxHealth state.
SetMaxHealth<override>(MaxHealth:float)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
