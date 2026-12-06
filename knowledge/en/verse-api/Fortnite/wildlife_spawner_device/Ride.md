# wildlife_spawner_device.Ride

> Summary: Teleports `Agent` to the nearest wildlife, then `Agent` mounts that wildlife.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Teleports `Agent` to the nearest wildlife, then `Agent` mounts that wildlife.
Ride<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Spawn → Ride(P) → RiddenEvent、Dismount(P) → DismountedEvent` → `riddenEvents=0 dismountedEvents=0 canRide=false`

## Notes
- With canRide set to false in the placement, RiddenEvent did not fire.
