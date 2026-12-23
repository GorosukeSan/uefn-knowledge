# supply_drop_spawner_device.Lock

> Summary: Locks the supply crate so `agent`s cannot open it.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Locks the supply crate so `agent`s cannot open it.
Lock<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Spawn(P) → events while waiting 8 seconds → Lock → Unlock → Open(P) → DestroyBalloon → DestroySpawnedDrops → 1 second → events` → `after8s ev=[] | after destroy ev=[balloonPopped,landed,crateDestroyed]`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

lock_example := class(creative_device):
    @editable
    Device:supply_drop_spawner_device = supply_drop_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.Lock()
```
