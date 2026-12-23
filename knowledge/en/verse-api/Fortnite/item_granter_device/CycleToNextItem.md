# item_granter_device.CycleToNextItem

> Summary: Cycles to the next item. If *Grant on Cycle* is set `Agent` will be granted the item.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Cycles to the next item. If *Grant on Cycle* is set `Agent` will be granted the item.
CycleToNextItem<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior summary
- The editor values below are results from a granter with no items registered (as placed).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetItemIndex changes over CycleToNextItem(P) x3` → `0->-1->-1->-1`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 次のアイテムに切り替える。*Grant on Cycle*が設定されていれば`Agent`にそのアイテムを付与する。
cycletonextitem_example := class(creative_device):
    @editable
    Target:item_granter_device = item_granter_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.CycleToNextItem(Agent)
```
