# button_device.SetInteractionTime

> Summary: Sets the duration of the interaction required to activate this device (in seconds).
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the duration of the interaction required to activate this device (in seconds).
SetInteractionTime<public>(Time:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `SetInteractionTime(1.5) / SetInteractionText / SetMaxTriggerCount(3) → Get` → `time=1.500000 max=3 remaining=3`
- Verified (v44.00, in the editor; read back the default, a typical value and a negative value): `GetInteractionTime at default / after SetInteractionTime(2.5) / after (-1.0)` → `default=0.000000 set2.5=2.500000 setNeg=0.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ボタンの長押し時間（秒）。
setinteractiontime_example := class(creative_device):
    @editable
    Target:button_device = button_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetInteractionTime(1.5)
```
