# trick_tile_device.ToggleAgentContactTrigger

> Summary: Flips the device between `EnableAgentContactTrigger` and `DisableAgentContactTrigger.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Flips the device between `EnableAgentContactTrigger` and `DisableAgentContactTrigger.
ToggleAgentContactTrigger<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }

toggleagentcontacttrigger_example := class(creative_device):
    @editable
    Device:trick_tile_device = trick_tile_device{}

    OnBegin<override>()<suspends>:void =
        Device.ToggleAgentContactTrigger()
```
