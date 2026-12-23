# conditional_button_device.SetInteractionTime

> Summary: Sets the time (in seconds) that an interaction with this device should take to complete.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the time (in seconds) that an interaction with this device should take to complete.
SetInteractionTime<public>(Time:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetInteractionTime(1.5) → GetInteractionTime, then restore` → `before=0.000000 after=1.500000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 押すのにかかる時間（秒）を設定する。
setinteractiontime_example := class(creative_device):
    @editable
    Target:conditional_button_device = conditional_button_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetInteractionTime(1.5)
```
