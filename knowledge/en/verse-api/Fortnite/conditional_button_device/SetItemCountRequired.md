# conditional_button_device.SetItemCountRequired

> Summary: Sets the quantity of a specific key item type that needs to be collected in order to activate the switch. `KeyItemIndex` ranges from `0` to number of key item types - 1.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the quantity of a specific key item type that needs to be collected in order to activate the switch.
# `KeyItemIndex` ranges from `0` to number of key item types - 1.
SetItemCountRequired<public>(KeyItemIndex:int, Count:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetItemCountRequired(0, 3) → Get / GetRemaining, also for out-of-range index 5` → `index0 1->3 remaining=3 | index5 set2 -> 0`
<!-- CHK:BEGIN -->

## Notes
- Setting the out-of-range index 5 left the required count for 5 at 0.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# キーアイテムの必要数を設定する（番号は 0 から）。
setitemcountrequired_example := class(creative_device):
    @editable
    Target:conditional_button_device = conditional_button_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetItemCountRequired(0, 3)
```
