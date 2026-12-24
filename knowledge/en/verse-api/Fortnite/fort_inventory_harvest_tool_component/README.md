# fort_inventory_harvest_tool_component

> Summary: A one-slot inventory that holds the pickaxe.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Itemization`

## When to use it
Use it to make a player switch to the pickaxe. Taking the item inside and calling `Equip` left it equipped (v44.00).

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Makes anyone entering the mining area switch to the pickaxe
mine_entrance_device := class(creative_device):
    @editable
    Mine:volume_device = volume_device{}

    OnBegin<override>()<suspends>:void =
        Mine.AgentEntersEvent.Subscribe(EquipPickaxe)

    EquipPickaxe(Agent:agent):void =
        for:
            Inventory : Agent.FindDescendantComponents(fort_inventory_harvest_tool_component)
            Tool : Inventory.GetItems()
            Item := Tool.GetComponent[item_component]
        do:
            Equipped := Item.Equip()
            if (Equipped.GetError[]):
                Print("Could not switch")
```

There is only one slot, so remove the current tool before adding another. `AddItem` returns an error while it is full.

## Declaration
```verse
# `fort_inventory_harvest_tool_component` is the UEFN inventory for the Fortnite harvest tool.
fort_inventory_harvest_tool_component<native><public> := class<final>(fort_inventory_component):
```

## Related
- [fort_inventory_component (shared notes)](../fort_inventory_component/README.md)
