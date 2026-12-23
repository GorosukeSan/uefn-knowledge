# tracker_device.SetTitleText

> Summary: Sets the title for the `tracker_device`, which is displayed if *Show on HUD* is enabled. `Text` has a 32 character limit.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the title for the `tracker_device`, which is displayed if *Show on HUD* is enabled.
# `Text` has a 32 character limit.
SetTitleText<public>(Text:message):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetTitleText(text)` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

settitletext_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetTitleText(Title)

    Title<localizes>:message = "ミッション"
```
