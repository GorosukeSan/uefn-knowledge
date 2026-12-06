# wildlife_spawner_device.ConsumeEnergy

> Summary: Consumes energy from wildlife belonging to `Agent` by *Energy Consume Amount*.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Consumes energy from wildlife belonging to `Agent` by *Energy Consume Amount*.
ConsumeEnergy<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Spawn → ConsumeEnergy(P) (not riding)` → `no error`
