# capture_area_device.ToggleCaptureAllowed

> Summary: Toggles between `AllowCapture` and `DisallowCapture`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Toggles between `AllowCapture` and `DisallowCapture`.
ToggleCaptureAllowed<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `GiveControl(P) on each ToggleCaptureAllowed` → `toggle1 events=1 toggle2 events=1`
<!-- CHK:BEGIN -->

## Notes
- In either state of ToggleCaptureAllowed, GiveControl(P) fired ControlChangeEvent once.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Toggles whether capturing is allowed.
togglecaptureallowed_example := class(creative_device):
    @editable
    Target:capture_area_device = capture_area_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.ToggleCaptureAllowed()
```
