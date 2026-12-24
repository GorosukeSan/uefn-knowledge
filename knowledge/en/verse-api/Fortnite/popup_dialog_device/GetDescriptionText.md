# popup_dialog_device.GetDescriptionText

> Summary: Returns the *Description* text for this popup.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the *Description* text for this popup.
GetDescriptionText<public>()<transacts>:string = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `SetTitleText, SetDescriptionText, SetButtonCount(2), SetButtonText(…, 1) → Get〜 → Show(P) → 0.5 seconds → Hide(P)` → `title0=[] desc0=[] title=[VR title] desc=[VR desc] b0=[OK] b1=[VR b1] b9=[VR b9] bNeg=[]`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getdescriptiontext_example := class(creative_device):
    @editable
    Device:popup_dialog_device = popup_dialog_device{}

    OnBegin<override>()<suspends>:void =
        Print("Description: {Device.GetDescriptionText()}")
```
