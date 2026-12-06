# conditional_button_device.SetInteractionText

> Summary: Sets the text that appears when `agent`s approach the device. `Text` is limited to `150` characters and will revert back to default if empty.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the text that appears when `agent`s approach the device. `Text` is limited to `150` characters and will revert back to default if empty.
SetInteractionText<public>(Text:message):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetInteractionText(text)` → `no error`
