# capture_area_device.SetHeight

> Summary: Sets the *Capture Height* (in meters) of the capture area.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the *Capture Height* (in meters) of the capture area.
SetHeight<public>(Height:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetHeight(6.0) → GetHeight, then restore` → `before=0.250000 after=5.000000`
- Partially verified (v44.00, in the editor): `Set 1.0 / 3.0 / 5.0 / 10.0 / 20.0 in order and read each, wait a little and read again, finally restore the original value` → `initial=0.250000 1.000000->1.000000 3.000000->3.000000 5.000000->5.000000 10.000000->5.000000 20.000000->5.000000 late=5.000000 restored=0.250000`
- Partially verified (v44.00, in the editor): `Set height and radius to 8.0 at the same time and read them, then write the original values back as they were (round trip)` → `set8: height=0.250000->5.000000 radius=0.250000->5.000000 | writeBack height=0.250000 radius=0.250000`
<!-- CHK:BEGIN -->

## Notes
- GetHeight returned 5.0 even after setting 6.0.
- 1.0, 3.0 and 5.0 were returned as they were, and 10.0 and 20.0 returned 5.0. It stayed the same after waiting a little. The original value (0.25) could be written back.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 占領エリアの高さ（m）を設定する。
setheight_example := class(creative_device):
    @editable
    Target:capture_area_device = capture_area_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetHeight(400.0)
```
