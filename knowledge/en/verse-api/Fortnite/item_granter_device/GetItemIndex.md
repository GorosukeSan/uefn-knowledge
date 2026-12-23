# item_granter_device.GetItemIndex

> Summary: Returns the current Item Index that this device will grant when activated.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the current Item Index that this device will grant when activated.
GetItemIndex<public>()<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior summary
- The editor values below are results from a granter with no items registered (as placed).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetItemIndex` → `0`
- Partially verified (v44.00, in the editor): `GetItemIndex: after CycleToNextItem, SetNextItem(-1) and RestockItems while Disabled` → `index start=0 disabledCycleNext=-1 setNextMinus1=-1 afterRestock=-1`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# このデバイスが作動時に付与する現在のアイテムのインデックスを返す。
getitemindex_example := class(creative_device):
    @editable
    Target:item_granter_device = item_granter_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetItemIndex()
        Print("GetItemIndex の値: {Value}")
```
