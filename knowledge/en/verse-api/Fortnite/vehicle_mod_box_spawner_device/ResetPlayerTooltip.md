# vehicle_mod_box_spawner_device.ResetPlayerTooltip

> Summary: Reset the text of the tooltip that appears when a player gets close to the mod box without a vehicle, if it's been customized.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Reset the text of the tooltip that appears when a player gets close to the mod box without a vehicle, if it's been customized.
ResetPlayerTooltip<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `ResetPlayerTooltip()` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

resetplayertooltip_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.ResetPlayerTooltip()
```
