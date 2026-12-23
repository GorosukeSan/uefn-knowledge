# scout_spire_device.Spawn

> Summary: Spawns the Spire, causing it to become visible and enabling collision *  Does nothing if the Spire is already spawned or destroyed.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawns the Spire, causing it to become visible and enabling collision
# *  Does nothing if the Spire is already spawned or destroyed.
Spawn<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawn_example := class(creative_device):
    @editable
    Device:scout_spire_device = scout_spire_device{}

    OnBegin<override>()<suspends>:void =
        Device.Spawn()
```
