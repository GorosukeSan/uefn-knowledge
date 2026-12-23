# player_spawner_device.Disable

> Summary: Disables this device.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables this device.
Disable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- v44.00: `Player position → SpawnPlayer(P) → 1 second → position and distance to the device → Disable → Enable` → `before dist=102.987723 after dist=116.122606 sameChar=1`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disable_example := class(creative_device):
    @editable
    Device:player_spawner_device = player_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
