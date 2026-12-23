# prop_o_matic_manager_device.PingPlayerProps

> Summary: Manually ping all players that are currently hiding as props.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Manually ping all players that are currently hiding as props.
PingPlayerProps<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

pingplayerprops_example := class(creative_device):
    @editable
    Device:prop_o_matic_manager_device = prop_o_matic_manager_device{}

    OnBegin<override>()<suspends>:void =
        Device.PingPlayerProps()
```
