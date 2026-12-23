# item_granter_device.SetItemGrantCountAtIndex

> Summary: Sets the number of items this Item Granter will award for the item at the specified `ItemIndex`. `Count` must be greater than 0. If *Cycle Behavior* is *Stop*, `ItemIndex` is clamped to the number of items in the Item Granter. If *Cycle Behavior* is *Wrap*, `ItemIndex` is modulo'd to the number of items in the Item Granter.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the number of items this Item Granter will award for the item at the specified `ItemIndex`.
# `Count` must be greater than 0.
# If *Cycle Behavior* is *Stop*, `ItemIndex` is clamped to the number of items in the Item Granter.
# If *Cycle Behavior* is *Wrap*, `ItemIndex` is modulo'd to the number of items in the Item Granter.
SetItemGrantCountAtIndex<public>(ItemIndex:int, Count:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior summary
- The editor values below are results from a granter with no items registered (as placed).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetItemGrantCountAtIndex(0, 3) → Get, also for the out-of-range index 50` → `index0 0->3 index50 set3 -> 3`
- Partially verified (v44.00, in the editor): `SetItemGrantCountAtIndex with 0 / -2 / 7 → Get, and out-of-range index 1000` → `set0=0 setMinus2=0 set7at2=7 at1000=7`

## Notes
- `Count` must be greater than 0.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 指定した`ItemIndex`のアイテムについて、付与する個数を`Count`に設定する。
setitemgrantcountatindex_example := class(creative_device):
    @editable
    Target:item_granter_device = item_granter_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetItemGrantCountAtIndex(0, 5)
```
