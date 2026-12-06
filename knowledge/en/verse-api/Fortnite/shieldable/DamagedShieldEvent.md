# shieldable.DamagedShieldEvent

> Summary: Signaled when the shield is damaged.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Signaled when the shield is damaged.
DamagedShieldEvent<public>():listenable(damage_result)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set shield to 50 and Damage(20) → number of DamagedShieldEvent / DamagedEvent` → `shieldDamaged=1 damaged=0 healthAfter=100.000000`
