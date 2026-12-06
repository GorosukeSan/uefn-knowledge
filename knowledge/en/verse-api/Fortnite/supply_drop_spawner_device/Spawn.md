# supply_drop_spawner_device.Spawn

> Summary: Spawns a supply drop provided one hasn't already spawned. *Owning Team* is set to `Agent`'s team.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Spawns a supply drop provided one hasn't already spawned. *Owning Team* is set to `Agent`'s team.
Spawn<public>(Agent:agent):void = external {}

# Spawns a supply drop provided one hasn't already spawned.
Spawn<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
