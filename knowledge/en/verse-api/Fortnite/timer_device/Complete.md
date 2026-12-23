# timer_device.Complete

> Summary: Completes the timer for `Agent`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Completes the timer for `Agent`.
Complete<public>(Agent:agent):void = external {}

# Completes the timer.
Complete<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `Start → Complete → number of SuccessEvent` → `successEvents=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

complete_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.SuccessEvent.Subscribe(OnSuccess)
        Device.Start()
        Device.Complete()

    OnSuccess(Agent:?agent):void =
        Print("タイマー完了")
```
