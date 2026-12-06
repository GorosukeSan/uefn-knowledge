# guard_spawner_device.GetSpawnLimit

> Summary: Returns the spawn limit of the device.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the spawn limit of the device.
GetSpawnLimit<public>()<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetSpawnLimit as placed` → `1`

## Notes
- Calling Spawn() with no arguments three times in a row grew GetAgents to 1, 2, 3, and SpawnedEvent fired three times.
