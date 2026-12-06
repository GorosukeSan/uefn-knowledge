# wildlife_spawner_device.DismountAll

> Summary: Dismounts all `agent`s from wildlife.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Dismounts all `agent`s from wildlife.
DismountAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Spawn → Ride(P) → DismountAll → DismountedEvent` → `dismountedEvents=0`
