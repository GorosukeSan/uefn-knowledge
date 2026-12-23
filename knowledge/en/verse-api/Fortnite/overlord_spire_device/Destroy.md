# overlord_spire_device.Destroy

> Summary: Sets the Spire's health to zero, destroying it. *  Does nothing if the Spire has not spawned or is already destroyed.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the Spire's health to zero, destroying it.
# *  Does nothing if the Spire has not spawned or is already destroyed.
Destroy<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Spawn → subscribe to DestroyEvent and Destroy → Spawn again` → `destroyEvents=1 spawned=1 activated=0 destroyed=1 enabled=0 health=3000.000000/3000.000000 | spawnAfterDestroy: spawned=1 activated=0 destroyed=1 enabled=0 health=3000.000000/3000.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

destroy_example := class(creative_device):
    @editable
    Device:overlord_spire_device = overlord_spire_device{}

    OnBegin<override>()<suspends>:void =
        Device.Destroy()
```
