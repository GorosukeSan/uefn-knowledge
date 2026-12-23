# capture_area_device.SetRadius

> Summary: Sets the *Capture Radius* (in meters) of the capture area.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the *Capture Radius* (in meters) of the capture area.
SetRadius<public>(Radius:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetRadius(7.0) → GetRadius, then restore` → `before=0.250000 after=5.000000`
- Partially verified (v44.00, in the editor): `Set 1.0 / 3.0 / 5.0 / 10.0 / 20.0 in order and read each, wait a little and read again, finally restore the original value` → `initial=0.250000 1.000000->1.000000 3.000000->3.000000 5.000000->5.000000 10.000000->5.000000 20.000000->5.000000 late=5.000000 restored=0.250000`
<!-- CHK:BEGIN -->

## Notes
- Even after setting 7.0, GetRadius returned 5.0.
- 1.0, 3.0 and 5.0 were returned as they were, and 10.0 and 20.0 returned 5.0. It stayed the same after waiting a little. The original value (0.25) could be written back.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 占領エリアの半径（m）を設定する。
setradius_example := class(creative_device):
    @editable
    Target:capture_area_device = capture_area_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetRadius(800.0)
```
