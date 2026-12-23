# player_counter_device.ShowInfoPanel

> Summary: Show this device in the world as an info panel showing Current + Required player counts.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Show this device in the world as an info panel showing Current + Required player counts.
ShowInfoPanel<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ShowInfoPanel → IsShowingInfoPanel[]` → `showing=true`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

showinfopanel_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        Device.ShowInfoPanel()
```
