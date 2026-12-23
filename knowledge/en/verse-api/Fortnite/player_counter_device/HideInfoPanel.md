# player_counter_device.HideInfoPanel

> Summary: Hide this device info panel from the world.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Hide this device info panel from the world.
HideInfoPanel<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `ShowInfoPanel → HideInfoPanel → IsShowingInfoPanel[]` → `showing=false`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hideinfopanel_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        Device.HideInfoPanel()
```
