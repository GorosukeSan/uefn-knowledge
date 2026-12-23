# switch_device.SetTurnOnInteractionText

> Summary: Sets the *Turn On Text* to be displayed to a user when the switch is currently off, and offers an interaction to switch it on. Clamped to 150 characters.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the *Turn On Text* to be displayed to a user when the switch is currently off, and offers an interaction to switch it on. Clamped to 150 characters.
SetTurnOnInteractionText<public>(Text:message):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetTurnOnInteractionText(text)` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setturnoninteractiontext_example := class(creative_device):
    @editable
    Device:switch_device = switch_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetTurnOnInteractionText(OnText)

    OnText<localizes>:message = "スイッチを入れる"
```
