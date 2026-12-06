# objective_device.SetInvulnerable

> Summary: Sets the device either invulnerable or damageable
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the device either invulnerable or damageable
SetInvulnerable<public>(Invulnerable:logic):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetInvulnerable(true) → Damage(10) → false → Damage(10)` → `start=100.000000 damageWhileInvulnerable=100.000000 damageAfterOff=90.000000`
