# popup_dialog_device.GetButtonText

> Summary: Returns the *Button Text* for this popup at a specified index.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the *Button Text* for this popup at a specified index.
GetButtonText<public>(Index:int)<transacts>:string = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetTitleText, SetDescriptionText, SetButtonCount(2), SetButtonText(…, 1) → Get〜 → Show(P) → 0.5 seconds → Hide(P)` → `title0=[] desc0=[] title=[VR title] desc=[VR desc] b0=[OK] b1=[VR b1] b9=[VR b9] bNeg=[]`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getbuttontext_example := class(creative_device):
    @editable
    Device:popup_dialog_device = popup_dialog_device{}

    OnBegin<override>()<suspends>:void =
        Print("ボタン 1: {Device.GetButtonText(0)}")
```
