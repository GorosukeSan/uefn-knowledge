# item_granter_device.GrantItemToAll

> Summary: Grants an item without requiring an agent reference. This only works when *Receiving Players* is set to *All* or *Team Index*.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Grants an item without requiring an agent reference.
# This only works when *Receiving Players* is set to *All* or *Team Index*.
GrantItemToAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior summary
- The editor values below are results from a granter with no items registered (as placed).
- 0 events, and the number of items the player has does not change.
- Since it grants to everyone, ItemGrantedEvent is thought to fire once per player (Unverified).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to the event and GrantItemToAll` → `granted=0 withCount=0 lastCount=-99 index=0`

## Notes
- Works only when *Receiving Players* is *All* or *Team Index*.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# エージェントを指定せずにアイテムを付与する。
grantitemtoall_example := class(creative_device):
    @editable
    Target:item_granter_device = item_granter_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.GrantItemToAll()
```
