# conditional_button_device.SetItemScore

> Summary: Sets the score to be awarded for a key item. `KeyItemIndex` ranges from `0` to number of key item types - 1.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the score to be awarded for a key item. `KeyItemIndex` ranges from `0` to number of key item types - 1.
SetItemScore<public>(KeyItemIndex:int, Score:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetItemScore(0, 7) → GetItemScore(0), then restore` → `before=0 after=7`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# キーアイテムで入る点を設定する。
setitemscore_example := class(creative_device):
    @editable
    Target:conditional_button_device = conditional_button_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetItemScore(0, 10)
```
