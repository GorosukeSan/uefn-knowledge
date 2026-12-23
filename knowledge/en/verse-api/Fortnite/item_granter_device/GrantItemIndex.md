# item_granter_device.GrantItemIndex

> Summary: Grants an item at a specific `ItemIndex` to an `Agent`. `Index` should be between `0` and the available item count - 1. If Value is out of bounds, which item is granted is determined by *Cycle Behavior*.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3100}
# Grants an item at a specific `ItemIndex` to an `Agent`.
# `Index` should be between `0` and the available item count - 1.
# If Value is out of bounds, which item is granted is determined by *Cycle Behavior*.
GrantItemIndex<public>(Agent:agent, ItemIndex:int):void = external {}

@available {MinUploadedAtFNVersion := 3100}
# Grants an item at a specific `ItemIndex` to all players.
# Only functions when *Receiving Players* is set to *All* or *Team Index*.
# `Index` should be between `0` and the available item count - 1.
# If Value is out of bounds, which item is granted is determined by *Cycle Behavior*.
GrantItemIndex<public>(ItemIndex:int):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 3100}` (usable in projects uploaded with v31.00 or later)

## Behavior summary
- The editor values below are results from a granter with no items registered (as placed).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to the event and GrantItemIndex(P, 0) → GrantItemIndex(0)` → `granted=0 withCount=0 lastCount=-99 index=0`

## Notes
- Specify `Index` in the range 0 to (item count - 1).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 指定した`ItemIndex`のアイテムを`Agent`に付与する。
grantitemindex_example := class(creative_device):
    @editable
    Target:item_granter_device = item_granter_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.GrantItemIndex(Agent, 1)
```
