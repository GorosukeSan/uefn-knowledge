# damageable.DamagedEvent

> Summary: Signaled when damage is applied to the `damageable` object.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Signaled when damage is applied to the `damageable` object.
DamagedEvent<public>():listenable(damage_result)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Damage(10) at health 100 → DamagedEvent` → `damagedEvents=1 healthAfterDamage10=90.000000`
