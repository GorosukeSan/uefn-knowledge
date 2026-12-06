# wildlife_spawner_device.Spawn

> Summary: Spawns wildlife from this device. If spawn count is exceeded the oldest wildlife will be eliminated.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawns wildlife from this device. If spawn count is exceeded the oldest wildlife will be eliminated.
Spawn<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to SpawnedEvent and Spawn → number of GetAgents` → `agents=0->1 spawnedEvents=1`
