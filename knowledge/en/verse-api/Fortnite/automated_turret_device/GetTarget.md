# automated_turret_device.GetTarget

> Summary: Returns the `agent` currently targeted by the device.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the `agent` currently targeted by the device.
GetTarget<public>():?agent = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetTarget()` → `none`
