# conditional_button_device.IsHoldingItem

> Summary: Returns if the `Agent` is currently holding any of the items stored in the Device.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns if the `Agent` is currently holding any of the items stored in the Device.
IsHoldingItem<public>(Agent:agent)<transacts><decides>:void = external {}

# Returns if the `Agent` is currently holding the item stored at `KeyItemIndex`.
IsHoldingItem<public>(Agent:agent, KeyItemIndex:int)<transacts><decides>:void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsHoldingItem[P] / IsHoldingItem[P, 0] (no items given)` → `any=false index0=false`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# agent がキーアイテムのどれか（番号を渡すとその番号）を持っていれば成功する。
isholdingitem_example := class(creative_device):
    @editable
    Target:conditional_button_device = conditional_button_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Target.IsHoldingItem[Agent]):
            Print("IsHoldingItem が成功した")
        else:
            Print("IsHoldingItem が失敗した")
```
