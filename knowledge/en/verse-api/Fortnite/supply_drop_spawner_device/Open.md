# supply_drop_spawner_device.Open

> Summary: Opens the supply crate, ignoring the locked or unlocked state. `Agent` acts as the instigator of the open action.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Opens the supply crate, ignoring the locked or unlocked state. `Agent` acts as the instigator of the open action.
Open<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
