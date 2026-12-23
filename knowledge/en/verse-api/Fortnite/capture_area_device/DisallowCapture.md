# capture_area_device.DisallowCapture

> Summary: Disallows this device from being captured.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disallows this device from being captured.
DisallowCapture<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `DisallowCapture → GiveControl(P)` → `giveControlWhileDisallowed events=1`
<!-- CHK:BEGIN -->

## Notes
- GiveControl(P) fired ControlChangeEvent once even during DisallowCapture.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 占領できないようにする。
disallowcapture_example := class(creative_device):
    @editable
    Target:capture_area_device = capture_area_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.DisallowCapture()
```
