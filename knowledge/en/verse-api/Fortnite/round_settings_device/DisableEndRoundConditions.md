# round_settings_device.DisableEndRoundConditions

> Summary: Disables all end-round conditions. The round must be ended through calling `EndRound` or a creative event after this is called.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables all end-round conditions. The round must be ended through calling `EndRound` or a creative event after this is called.
DisableEndRoundConditions<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disableendroundconditions_example := class(creative_device):
    @editable
    Device:round_settings_device = round_settings_device{}

    OnBegin<override>()<suspends>:void =
        # 終了条件を無効にして、EndRound で手動終了にする。
        Device.DisableEndRoundConditions()
```
