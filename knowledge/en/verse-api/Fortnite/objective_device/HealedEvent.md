# objective_device.HealedEvent

> Summary: objective_device.HealedEvent
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
HealedEvent<override>():listenable(healing_result) = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Heal(10) at full health, and the HealedEvent of Heal(10) at half health` → `healAtFull events=1 | healAtHalf events=2 amount=10.000000`
