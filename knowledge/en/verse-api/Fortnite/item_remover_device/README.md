# item_remover_device

> Summary: Takes items out of a player's inventory, either dropping them or removing them.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to take back a borrowed weapon when someone leaves an area, or to make a downed player drop their items. The *Affected Objects* setting decides which items are affected. It is often paired with [item_granter_device](../item_granter_device/README.md).

## How to use it
This shooting range gives a weapon on entry and takes it back on exit.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

shooting_range_device := class(creative_device):

    @editable
    RangeArea:volume_device = volume_device{}

    @editable
    WeaponGranter:item_granter_device = item_granter_device{}

    @editable
    WeaponRemover:item_remover_device = item_remover_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            RangeArea.AgentEntersEvent.Subscribe(OnEntered)
            RangeArea.AgentExitsEvent.Subscribe(OnExited)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEntered(Agent:agent):void =
        WeaponGranter.GrantItem(Agent)

    OnExited(Agent:agent):void =
        WeaponRemover.Remove(Agent)
```

Verse cannot choose what is removed. By default, only items registered in the device are affected, so register the weapon in both the granter and the remover. A different rarity counts as a different item. To take it back regardless of rarity, turn on *Remove All Variations of the Selected Item*.

To reliably take back item entities made in Verse, keep the entity when you hand it out ([recovering items](../../../uefn/04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)).

## Declaration
```verse
# Used to cause `agent`s to drop or lose items from their inventory. For example, if an `agent` is *Down But Not Out*, they could drop items from their inventory, and other `agent`s could then pick up those items.
item_remover_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Remove items from `Agent`s inventory. The items that are removed can be configured using *Affected Items*.
    Remove<public>(Agent:agent):void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `Remove` | Removes the items chosen by *Affected Objects* from the person's inventory. |
