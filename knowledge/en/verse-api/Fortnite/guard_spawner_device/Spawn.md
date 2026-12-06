# guard_spawner_device.Spawn

> Summary: Tries to spawn a guard.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Tries to spawn a guard.
Spawn<public>():void = external {}

# Tries to spawn a guard. If *Auto Hire When Spawned* is set to *Triggering Player* the guard will be hired by `Instigator`.
Spawn<public>(Instigator:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to SpawnedEvent and Spawn() → Spawn(P)` → `afterSpawn=1 afterSpawn(P)=2 (spawned) spawnedEvents=2`

## Notes
- Even when GetSpawnLimit is 1, repeated Spawn calls made GetAgents return 2 or more.
