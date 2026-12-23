# item_granter_device.GrantItem

> Summary: Grants an item to `Agent`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Grants an item to `Agent`.
GrantItem<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior summary
- The editor values below are results from a granter with no items registered (as placed).
- Calling it does not change the number of items the player has (16 → 16), and ItemGrantedEvent fires 0 times (verified (v44.00, in the editor): 2 ways).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to ItemGrantedEvent / GrantItemWithCountEvent and GrantItem(P)` → `granted=0 withCount=0 lastCount=-99 index=0`
- Partially verified (v44.00, in the editor): `GrantItem / GrantItemIndex / GrantItemToAll on a granter with no items → the number of items the player has (the 2nd way instead of events)` → `items before=16 afterGrant=16 afterIndexAndAll=16 grantedEvents=0`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Agent`にアイテムを付与する。
grantitem_example := class(creative_device):
    @editable
    Target:item_granter_device = item_granter_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.GrantItem(Agent)
```
