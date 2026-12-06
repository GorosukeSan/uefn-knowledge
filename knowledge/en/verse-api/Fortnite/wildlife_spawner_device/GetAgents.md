# wildlife_spawner_device.GetAgents

> Summary: Get all agents created by this device.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Get all agents created by this device.
GetAgents<public>()<transacts>:[]agent = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Spawn x2 → number of GetAgents → after Despawn` → `after2Spawns=2 afterDespawn=0`
