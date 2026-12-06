# vehicle_mod_box_spawner_device.GetSpawnCount

> Summary: Returns the number of times the device has spawned a mod box.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the number of times the device has spawned a mod box.
GetSpawnCount<public>()<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetSpawnCount → GetSpawnCount after each of 2 respawns` → `counts=7->8->9`
