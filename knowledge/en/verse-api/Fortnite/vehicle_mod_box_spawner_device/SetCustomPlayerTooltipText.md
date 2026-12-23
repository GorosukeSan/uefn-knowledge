# vehicle_mod_box_spawner_device.SetCustomPlayerTooltipText

> Summary: Set the `Text` of the tooltip that appears when a player gets close to the mod box without a vehicle. * The displayed text will not exceed 50 characters. * The following characters are disallowed: {, }, <, >, \, /, and |.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the `Text` of the tooltip that appears when a player gets close to the mod box without a vehicle.
# * The displayed text will not exceed 50 characters.
# * The following characters are disallowed: {, }, <, >, \, /, and |.
SetCustomPlayerTooltipText<public>(Text:message):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetCustomPlayerTooltipText(text)` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setcustomplayertooltiptext_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetCustomPlayerTooltipText(Tooltip)

    Tooltip<localizes>:message = "壊して車を強化"
```
