# popup_dialog_device.SetTitleText

> Summary: Sets the *Title* text for this popup. `Text` should be no more than `32` characters.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the *Title* text for this popup. `Text` should be no more than `32` characters.
SetTitleText<public>(Text:message):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetTitleText, SetDescriptionText, SetButtonCount(2), SetButtonText(…, 1) → Get〜 → Show(P) → 0.5 seconds → Hide(P)` → `title0=[] desc0=[] title=[VR title] desc=[VR desc] b0=[OK] b1=[VR b1] b9=[VR b9] bNeg=[]`
<!-- CHK:BEGIN -->

## Notes
- Keep `Text` within 32 characters.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

settitletext_example := class(creative_device):
    @editable
    Device:popup_dialog_device = popup_dialog_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetTitleText(Title)

    Title<localizes>:message = "確認"
```
