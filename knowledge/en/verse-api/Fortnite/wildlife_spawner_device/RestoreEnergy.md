# wildlife_spawner_device.RestoreEnergy

> Summary: Restores energy to wildlife belonging to `Agent` by *Energy Restore Amount*.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Restores energy to wildlife belonging to `Agent` by *Energy Restore Amount*.
RestoreEnergy<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Spawn → RestoreEnergy(P) (not riding)` → `no error`
