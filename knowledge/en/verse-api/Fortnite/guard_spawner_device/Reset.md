# guard_spawner_device.Reset

> Summary: Resets the spawn count allowing spawning of a new batch of guards.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets the spawn count allowing spawning of a new batch of guards.
(/Fortnite.com/Devices/guard_spawner_device:)Reset<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Spawn → Reset → number of GetAgents` → `agentsAfterReset=1`

## Notes
- After Spawn and then Reset, the GetAgents count was still 1.
