# damageable.Damage

> Summary: Damage the `damageable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no damage. Use `Damage(:damage_args):void` when damage is being applied from a known instigator and source.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Damage the `damageable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no damage.
# Use `Damage(:damage_args):void` when damage is being applied from a known instigator and source.
Damage<public>(Amount:float):void

# Damage the `damageable` object by `Args.Amount`. Setting `Amount` to less than 0 will cause no damage.
Damage<public>(Args:damage_args):void
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `Set shield to 50 and Damage(20) → shield and health` → `shield50-dmg20=30.000000 health=100.000000->100.000000`
