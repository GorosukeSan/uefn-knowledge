# fort_inventory_ammo_component

> Summary: The inventory that holds a player's ammo.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Itemization`

## When to use it
Find it with `Agent.FindDescendantComponents(fort_inventory_ammo_component)` to count remaining ammo or resupply only those who ran out. Read the amount from `StackSize` of each item's `stackable_component`.

This device resupplies only players who are low on ammo. The ammo comes from an [item_granter_device](../item_granter_device/README.md) set up to give it.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Resupplies whoever presses the button if they have fewer than 30 rounds
ammo_station_device := class(creative_device):
    @editable
    Button:button_device = button_device{}

    # An item_granter_device set up to give ammo
    @editable
    AmmoGranter:item_granter_device = item_granter_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Total := CountAmmo(Agent)
        if (Total < 30):
            AmmoGranter.GrantItem(Agent)
        else:
            Print("{Total} rounds left")

    CountAmmo(Agent:agent):int =
        var Total:int = 0
        for:
            Inventory : Agent.FindDescendantComponents(fort_inventory_ammo_component)
            Item : Inventory.GetItems()
            Stack := Item.GetComponent[stackable_component]
        do:
            set Total += Stack.StackSize
        Total
```

Only ammo goes in: `AddItem` with an assault rifle returned an error. There is no slot limit, so `GetMaxSlots[]` fails (v44.00).

## Declaration
```verse
# `fort_inventory_ammo_component` is the inventory for Fortnite ammo.
fort_inventory_ammo_component<native><public> := class<final>(fort_inventory_component):
```

## Related
- [fort_inventory_component (shared notes)](../fort_inventory_component/README.md)
