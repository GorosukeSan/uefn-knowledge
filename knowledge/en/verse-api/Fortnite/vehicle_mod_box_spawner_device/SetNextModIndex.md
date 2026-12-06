# vehicle_mod_box_spawner_device.SetNextModIndex

> Summary: Set the next mod box to spawn to be the one at `Index` in the device's list. * The first index in the list is `0` for Custom List Mod 1. * Does nothing if this device is disabled, *Possible Mods* is not set to `Custom List`, or `Index` is invalid.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the next mod box to spawn to be the one at `Index` in the device's list.
# * The first index in the list is `0` for Custom List Mod 1.
# * Does nothing if this device is disabled, *Possible Mods* is not set to `Custom List`, or `Index` is invalid.
SetNextModIndex<public>(Index:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetNextModIndex(2) → GetCurrentIndex → respawn` → `indexAfterSet=-1 respawn=(spawnedEvents=1 index=-1) indexAfterSpawn=-1`

## Notes
- After SetNextModIndex(2), GetCurrentIndex stayed -1, and the index of the re-spawned box was also -1.
