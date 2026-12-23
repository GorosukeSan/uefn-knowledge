# tracker_device.SetDescriptionText

> Summary: Sets a description for the `tracker_device`, which is displayed if *Show on HUD* is enabled. `Text` has a 64 character limit.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets a description for the `tracker_device`, which is displayed if *Show on HUD* is enabled.
# `Text` has a 64 character limit.
SetDescriptionText<public>(Text:message):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetDescriptionText(text)` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setdescriptiontext_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetDescriptionText(Desc)

    Desc<localizes>:message = "敵を倒そう"
```
