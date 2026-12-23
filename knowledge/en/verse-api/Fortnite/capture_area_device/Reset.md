# capture_area_device.Reset

> Summary: Resets control of this device for all teams.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets control of this device for all teams.
(/Fortnite.com/Devices/capture_area_device:)Reset<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GiveControl(P) → Reset (does NeutralizeEvent fire?) → GiveControl(P) again` → `neutralizeEventsOnReset=0 giveControlAgainEvents=1`
<!-- CHK:BEGIN -->

## Notes
- Reset does not fire NeutralizeEvent.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 全チームの占領を解く。
reset_example := class(creative_device):
    @editable
    Target:capture_area_device = capture_area_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Reset()
```
