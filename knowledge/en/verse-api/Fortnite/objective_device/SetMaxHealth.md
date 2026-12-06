# objective_device.SetMaxHealth

> Summary: objective_device.SetMaxHealth
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
SetMaxHealth<override>(MaxHealth:float)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetMaxHealth(2x) → GetMaxHealth / GetHealth, then restore` → `max 100.000000->200.000000 healthAfter=200.000000`
