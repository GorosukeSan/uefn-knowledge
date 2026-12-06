# hud_message_device.SetText

> Summary: Sets the *Message* to be displayed when the HUD message is activated. `Text` is clamped to 150 characters.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the *Message* to be displayed when the HUD message is activated. `Text` is clamped to 150 characters.
SetText<public>(Text:message):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- `Text` is truncated to 150 characters.
