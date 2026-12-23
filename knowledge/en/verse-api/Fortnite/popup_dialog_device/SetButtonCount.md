# popup_dialog_device.SetButtonCount

> Summary: Sets the number of buttons this popup has. Button Count is not updated on active Popups.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the number of buttons this popup has.
# Button Count is not updated on active Popups.
SetButtonCount<public>(Count:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetTitleText, SetDescriptionText, SetButtonCount(2), SetButtonText(…, 1) → Get〜 → Show(P) → 0.5 seconds → Hide(P)` → `title0=[] desc0=[] title=[VR title] desc=[VR desc] b0=[OK] b1=[VR b1] b9=[VR b9] bNeg=[]`
<!-- CHK:BEGIN -->

## Notes
- Not reflected in popups that are already showing.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setbuttoncount_example := class(creative_device):
    @editable
    Device:popup_dialog_device = popup_dialog_device{}

    OnBegin<override>()<suspends>:void =
        # 表示中のポップアップには反映されない。
        Device.SetButtonCount(2)
```
