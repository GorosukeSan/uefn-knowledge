# objective_device.DamagedEvent

> Summary: objective_device.DamagedEvent
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
DamagedEvent<override>():listenable(damage_result) = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to DamagedEvent() and Damage(3.0)` → `events=1 amount=3.000000`
