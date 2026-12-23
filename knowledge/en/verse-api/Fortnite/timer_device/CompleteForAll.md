# timer_device.CompleteForAll

> Summary: Completes the timer for all `agent`s.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Completes the timer for all `agent`s.
CompleteForAll<public>(Agent:agent):void = external {}

# Completes the timer for all `agent`s.
CompleteForAll<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Start → CompleteForAll → count of SuccessEvent` → `successEvents=1 activeAfter=10.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

completeforall_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.SuccessEvent.Subscribe(OnSuccess)
        Device.StartForAll()
        Device.CompleteForAll()

    OnSuccess(Agent:?agent):void =
        Print("全員のタイマー完了")
```
