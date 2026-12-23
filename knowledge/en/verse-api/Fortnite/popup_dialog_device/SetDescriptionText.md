# popup_dialog_device.SetDescriptionText

> Summary: Sets the *Description* text for this popup. `Text` should be no more than `350` characters.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the *Description* text for this popup. `Text` should be no more than `350` characters.
SetDescriptionText<public>(Text:message):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetTitleText, SetDescriptionText, SetButtonCount(2), SetButtonText(…, 1) → Get〜 → Show(P) → 0.5 seconds → Hide(P)` → `title0=[] desc0=[] title=[VR title] desc=[VR desc] b0=[OK] b1=[VR b1] b9=[VR b9] bNeg=[]`
<!-- CHK:BEGIN -->

## Notes
- `Text` must be 350 characters or fewer.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setdescriptiontext_example := class(creative_device):
    @editable
    Device:popup_dialog_device = popup_dialog_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetDescriptionText(Description)

    Description<localizes>:message = "準備はいいですか？"
```
