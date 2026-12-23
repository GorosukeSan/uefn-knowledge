# round_settings_device.ToggleMatchmaking

> Summary: Toggles between `EnableMatchmaking` and `DisableMatchmaking`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Toggles between `EnableMatchmaking` and `DisableMatchmaking`.
ToggleMatchmaking<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

togglematchmaking_example := class(creative_device):
    @editable
    Device:round_settings_device = round_settings_device{}

    OnBegin<override>()<suspends>:void =
        Device.ToggleMatchmaking()
```
