# round_settings_device.DisableMatchmaking

> Summary: Disables the ability for players to Matchmake into the Island. Only applies to published games that have matchmaking turned on in the Island settings
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables the ability for players to Matchmake into the Island. Only applies to published games that have matchmaking turned on in the Island settings
DisableMatchmaking<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- Applies only to published games with matchmaking enabled.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disablematchmaking_example := class(creative_device):
    @editable
    Device:round_settings_device = round_settings_device{}

    OnBegin<override>()<suspends>:void =
        Device.DisableMatchmaking()
```
