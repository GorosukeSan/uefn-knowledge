# item_granter_device.SetNextItem

> Summary: Sets the next item to be granted. * `Index` should be between `0` and the available item count - 1. * Calling `SetNextItem` with an invalid index will do nothing.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the next item to be granted.
# * `Index` should be between `0` and the available item count - 1.
# * Calling `SetNextItem` with an invalid index will do nothing.
SetNextItem<public>(Index:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior summary
- The editor values below are results from a granter with no items registered (as placed).
- Since there are no items, every index is thought to have been treated as invalid (verified (v44.00, in the editor): the index does not change in 2 ways, 1 / 99 and -1).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetNextItem(1) / SetNextItem(99) → GetItemIndex, then restore` → `before=0 set1=0 set99=0`

## Notes
- `Index` ranges from 0 to the number of items minus 1.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 次に付与するアイテムを`Index`で設定する。無効なインデックスを渡すと何もしない。
setnextitem_example := class(creative_device):
    @editable
    Target:item_granter_device = item_granter_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetNextItem(0)
```
