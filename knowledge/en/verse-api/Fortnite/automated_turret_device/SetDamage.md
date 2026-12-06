# automated_turret_device.SetDamage

> Summary: Sets the amount of damage the turret will do per shot to targets to `Damage`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the amount of damage the turret will do per shot to targets to `Damage`.
SetDamage<public>(Damage:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetDamage(0.0)` → `no error`
