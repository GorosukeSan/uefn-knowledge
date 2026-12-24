# tracker_device.HasReachedTarget

> Summary: Is true if `Agent` has reached the *TargetValue* for the tracker.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Is true if `Agent` has reached the *TargetValue* for the tracker.
HasReachedTarget<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `SetTarget(2) → HasReachedTarget[P] at each of SetValue(P, 1) / (P, 2)` → `value1=false value2=true`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

hasreachedtarget_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Device.HasReachedTarget[Agent]):
            Print("Target reached")
        else:
            Print("Not there yet")
```
