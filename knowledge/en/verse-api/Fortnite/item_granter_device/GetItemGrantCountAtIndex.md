# item_granter_device.GetItemGrantCountAtIndex

> Summary: Returns the number of items this Item Granter will award for the item at the specified `Index`. This will return 0 if `Index` is invalid. If *Cycle Behavior* is *Stop*, `Index` is clamped to the number of items in the Item Granter. If *Cycle Behavior* is *Wrap*, `Index` is modulo'd to the number of items in the Item Granter.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the number of items this Item Granter will award for the item at the specified `Index`.
# This will return 0 if `Index` is invalid.
# If *Cycle Behavior* is *Stop*, `Index` is clamped to the number of items in the Item Granter.
# If *Cycle Behavior* is *Wrap*, `Index` is modulo'd to the number of items in the Item Granter.
GetItemGrantCountAtIndex<public>(Index:int)<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior summary
- The editor values below are results from a granter with no items registered (as placed).
- `<transacts>`.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetItemGrantCountAtIndex(0〜3 / -1)` → `[0..3]=3,3,3,3 -1=3`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 指定した`Index`のアイテムについて、付与される個数を返す。
getitemgrantcountatindex_example := class(creative_device):
    @editable
    Target:item_granter_device = item_granter_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetItemGrantCountAtIndex(0)
        Print("GetItemGrantCountAtIndex の値: {Value}")
```
