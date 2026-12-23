# player_counter_device.CompareToTarget

> Summary: Triggers an evaluation of the current count vs *Target Player Count*, signaling `CountSucceedsEvent` or `CountFailsEvent` based on the evaluation result.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Triggers an evaluation of the current count vs *Target Player Count*, signaling `CountSucceedsEvent` or `CountFailsEvent` based on the evaluation result.
CompareToTarget<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `With target 1, CompareToTarget with 0 players and with 1 player → cumulative success / failure events` → `count0:(ok=0,fail=1) afterRegister:(ok=2,fail=1)`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

comparetotarget_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        Device.CountSucceedsEvent.Subscribe(OnSucceeded)
        Device.CountFailsEvent.Subscribe(OnFailed)
        Device.CompareToTarget()

    OnSucceeded():void =
        Print("人数が目標に届いた")

    OnFailed():void =
        Print("人数が目標に届かない")
```
