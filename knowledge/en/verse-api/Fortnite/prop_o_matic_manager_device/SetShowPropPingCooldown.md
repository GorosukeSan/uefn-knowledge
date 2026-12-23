# prop_o_matic_manager_device.SetShowPropPingCooldown

> Summary: Toggle showing the prop ping cooldown.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Toggle showing the prop ping cooldown.
SetShowPropPingCooldown<public>(On:logic):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setshowproppingcooldown_example := class(creative_device):
    @editable
    Device:prop_o_matic_manager_device = prop_o_matic_manager_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetShowPropPingCooldown(true)
```
