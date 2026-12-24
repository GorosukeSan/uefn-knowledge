# round_settings_device.DisableEndRoundConditions

> Summary: Disables all end-round conditions. The round must be ended through calling `EndRound` or a creative event after this is called.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables all end-round conditions. The round must be ended through calling `EndRound` or a creative event after this is called.
DisableEndRoundConditions<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disableendroundconditions_example := class(creative_device):
    @editable
    Device:round_settings_device = round_settings_device{}

    OnBegin<override>()<suspends>:void =
        # Disables the end conditions so the round is ended manually with EndRound.
        Device.DisableEndRoundConditions()
```
