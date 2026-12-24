# popup_dialog_device.SetButtonText

> Summary: Sets the *Button Text* for a button at a specific index on this popup. * `Text` should be no more than `24` characters. * If `Text` is empty the button will show *OK* instead. * Button 1 uses `Index` 0.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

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

## Behavior in the editor
- v44.00: `SetTitleText, SetDescriptionText, SetButtonCount(2), SetButtonText(…, 1) → Get〜 → Show(P) → 0.5 seconds → Hide(P)` → `title0=[] desc0=[] title=[VR title] desc=[VR desc] b0=[OK] b1=[VR b1] b9=[VR b9] bNeg=[]`
<!-- CHK:BEGIN -->

## Notes
- `Text` must be 24 characters or fewer.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setbuttontext_example := class(creative_device):
    @editable
    Device:popup_dialog_device = popup_dialog_device{}

    OnBegin<override>()<suspends>:void =
        # Changes the text of button 1 (Index 0).
        Device.SetButtonText(ButtonLabel, 0)

    ButtonLabel<localizes>:message = "Yes"
```
