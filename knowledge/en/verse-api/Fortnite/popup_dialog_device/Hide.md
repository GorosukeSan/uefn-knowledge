# popup_dialog_device.Hide

> Summary: Hides the popup from `Agent`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Hides the popup from `Agent`.
Hide<public>(Agent:agent):void = external {}

# Hides the popup from all `agent`s in the experience.
Hide<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetTitleText, SetDescriptionText, SetButtonCount(2), SetButtonText(…, 1) → Get〜 → Show(P) → 0.5 seconds → Hide(P)` → `title0=[] desc0=[] title=[VR title] desc=[VR desc] b0=[OK] b1=[VR b1] b9=[VR b9] bNeg=[]`
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Show(P) → Hide(P) → Disable → Show(P) → Enable → Show(P) → Hide(). Running totals of events` → `| show: shown=1 dismiss=0 timeout=0 resp=0 | hide: shown=1 dismiss=1 timeout=0 resp=0 | off: shown=1 dismiss=1 timeout=0 resp=0 | showOff: shown=1 dismiss=1 timeout=0 resp=0 | on: shown=1 dismiss=1 timeout=0 resp=0 | showOn: shown=2 dismiss=1 timeout=0 resp=0 | hideAll: shown=2 dismiss=2 timeout=0 resp=0 `

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hide_example := class(creative_device):
    @editable
    Device:popup_dialog_device = popup_dialog_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人のポップアップだけ閉じる。
        Device.Hide(Agent)
```
