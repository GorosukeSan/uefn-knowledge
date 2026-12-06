# popup_dialog_device.SetButtonText

> Summary: Sets the *Button Text* for a button at a specific index on this popup. * `Text` should be no more than `24` characters. * If `Text` is empty the button will show *OK* instead. * Button 1 uses `Index` 0.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the *Button Text* for a button at a specific index on this popup.
# * `Text` should be no more than `24` characters.
# * If `Text` is empty the button will show *OK* instead.
# * Button 1 uses `Index` 0.
SetButtonText<public>(Text:message, Index:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- `Text` must be 24 characters or fewer.
