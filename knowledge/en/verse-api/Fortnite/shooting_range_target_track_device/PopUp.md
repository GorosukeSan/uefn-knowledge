# shooting_range_target_track_device.PopUp

> Summary: Causes the target attached to the track to transition from lying flat (inactive) to standing upright (active)
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Causes the target attached to the track to transition from lying flat (inactive) to standing upright (active)
PopUp<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `PopDown → subscribe to the event and PopUp` → `popUp=1 popDown=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

popup_example := class(creative_device):
    @editable
    Device:shooting_range_target_track_device = shooting_range_target_track_device{}

    OnBegin<override>()<suspends>:void =
        Device.PopUp()
```
