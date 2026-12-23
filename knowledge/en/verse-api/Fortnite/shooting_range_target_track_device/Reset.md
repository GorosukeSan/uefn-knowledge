# shooting_range_target_track_device.Reset

> Summary: Resets the target to its initial settings.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets the target to its initial settings.
(/Fortnite.com/Devices/shooting_range_target_track_device:)Reset<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `PopDown → subscribe to the event and Reset` → `reset after PopDown: popUp=1 popDown=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

reset_example := class(creative_device):
    @editable
    Device:shooting_range_target_track_device = shooting_range_target_track_device{}

    OnBegin<override>()<suspends>:void =
        Device.Reset()
```
