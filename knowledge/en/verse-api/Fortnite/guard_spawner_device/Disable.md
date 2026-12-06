# guard_spawner_device.Disable

> Summary: Disables this device. Guards will despawn if *Despawn Guards When Disabled* is set.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables this device. Guards will despawn if *Despawn Guards When Disabled* is set.
Disable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable → Spawn → number of GetAgents` → `spawnWhileDisabled agents=0`
