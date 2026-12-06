# roly_poly.Damage

> Summary: Damage the Roly Poly anonymously by 'Amount'. Setting 'Amount' to less than 0 will cause no damage. Use 'Damage(:damage_args):void' when damage is being applied from a known instigator and source. Damage caused by events will not cause players to be bucked from the Roly Poly.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Damage the Roly Poly anonymously by 'Amount'. Setting 'Amount' to less than 0 will cause no damage.
# Use 'Damage(:damage_args):void' when damage is being applied from a known instigator and source.
# Damage caused by events will not cause players to be bucked from the Roly Poly.
Damage<override>(Amount:float):void = external {}

# Damage the Roly Poly by 'Args.Amount'. Setting 'Amount' to less than 0 will cause no damage.
# Damage caused by events will not cause players to be bucked from the Roly Poly.
Damage<override>(Args:damage_args):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- Damage via events does not knock the player off the rolly polly.
