# capture_area_device.SetHeight

> Summary: Sets the *Capture Height* (in meters) of the capture area.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the *Capture Height* (in meters) of the capture area.
SetHeight<public>(Height:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `SetHeight(6.0) → GetHeight, then restore` → `before=0.250000 after=5.000000`
- v44.00: `Set 1.0 / 3.0 / 5.0 / 10.0 / 20.0 in order and read each, wait a little and read again, finally restore the original value` → `initial=0.250000 1.000000->1.000000 3.000000->3.000000 5.000000->5.000000 10.000000->5.000000 20.000000->5.000000 late=5.000000 restored=0.250000`
- v44.00: `Set height and radius to 8.0 at the same time and read them, then write the original values back as they were (round trip)` → `set8: height=0.250000->5.000000 radius=0.250000->5.000000 | writeBack height=0.250000 radius=0.250000`
<!-- CHK:BEGIN -->

## Notes
- GetHeight returned 5.0 even after setting 6.0.
- 1.0, 3.0 and 5.0 were returned as they were, and 10.0 and 20.0 returned 5.0. It stayed the same after waiting a little. The original value (0.25) could be written back.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Sets the height (m) of the capture area.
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
