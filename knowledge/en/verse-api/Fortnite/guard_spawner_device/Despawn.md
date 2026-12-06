# guard_spawner_device.Despawn

> Summary: Despawns guards.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Despawns guards.
Despawn<public>():void = external {}

# Despawns guards. `Instigator` will be considered as the eliminator of those guards.
Despawn<public>(Instigator:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Number of GetAgents after each of Spawn → Despawn() → Spawn → Despawn(P)` → `spawned=1 despawn()=0 spawned=1 despawn(P)=0`
