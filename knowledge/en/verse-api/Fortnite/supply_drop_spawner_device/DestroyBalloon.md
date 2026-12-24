# supply_drop_spawner_device.DestroyBalloon

> Summary: Destroys the balloon and causes the supply crate to freefall.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Destroys the balloon and causes the supply crate to freefall.
DestroyBalloon<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- v44.00: `Spawn(P) → events while waiting 8 seconds → Lock → Unlock → Open(P) → DestroyBalloon → DestroySpawnedDrops → 1 second → events` → `after8s ev=[] | after destroy ev=[balloonPopped,landed,crateDestroyed]`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

destroyballoon_example := class(creative_device):
    @editable
    Device:supply_drop_spawner_device = supply_drop_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # Destroys the balloon and lets the crate free fall.
        Device.DestroyBalloon()
```
