# healthful.SetMaxHealth

> Summary: Sets the maximum health state of the object. * MaxHealth will be clamped between 1.0 and Inf. * Current health state will be scaled up or down based on the scale difference between the old and new MaxHealth state.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Sets the maximum health state of the object.
# * MaxHealth will be clamped between 1.0 and Inf.
# * Current health state will be scaled up or down based on the scale difference between the old and new MaxHealth state.
SetMaxHealth<public>(MaxHealth:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetMaxHealth(50) → health and max health → restore` → `before h=100.000000 max=100.000000 | max50 h=50.000000 max=50.000000 | restored h=100.000000 max=100.000000`
