# tracker_device.SetDescriptionText

> Summary: Sets a description for the `tracker_device`, which is displayed if *Show on HUD* is enabled. `Text` has a 64 character limit.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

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
