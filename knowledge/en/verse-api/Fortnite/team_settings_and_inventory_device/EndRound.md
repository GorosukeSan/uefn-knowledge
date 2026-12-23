# team_settings_and_inventory_device.EndRound

> Summary: Ends the round and *Team* wins the round.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Ends the round and *Team* wins the round.
EndRound<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

endround_example := class(creative_device):
    @editable
    Device:team_settings_and_inventory_device = team_settings_and_inventory_device{}

    OnBegin<override>()<suspends>:void =
        # このデバイスのチームを勝者にしてラウンドを終える。
        Device.EndRound()
```
