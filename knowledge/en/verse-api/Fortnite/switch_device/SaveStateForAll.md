# switch_device.SaveStateForAll

> Summary: Saves the device state for all players
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Saves the device state for all players
SaveStateForAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

savestateforall_example := class(creative_device):
    @editable
    Device:switch_device = switch_device{}

    OnBegin<override>()<suspends>:void =
        Device.SaveStateForAll()
```
