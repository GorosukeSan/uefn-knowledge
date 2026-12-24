# inventory_component.RemoveItem

> Summary: Takes an item out of an inventory. Use it to take back a lent weapon, or to consume a key once it is used.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Removes an item from this inventory or its descendent inventories. Fails if the item could not be removed.
RemoveItem<native><final><public>(Item:entity)<transacts>:result(remove_item_result, []remove_item_error)
```

## How to use it
Pass the entity of the very item to remove. Remembering the entity you gave out keeps you from taking a different item of the same kind.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Armory }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Lends a pistol inside the area and takes back only that pistol on exit
pistol_rental_device := class(creative_device):
    @editable
    Range:volume_device = volume_device{}

    var Lent:[agent]entity = map{}

    OnBegin<override>()<suspends>:void =
        Range.AgentEntersEvent.Subscribe(OnEnter)
        Range.AgentExitsEvent.Subscribe(OnExit)

    OnEnter(Agent:agent):void =
        for (Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
            Pistol := pistol_template{}
            Added := Hotbar.AddItem(Pistol, ?AllowMergeItems := false)
            if (Added.GetSuccess[], set Lent[Agent] = Pistol) {}

    OnExit(Agent:agent):void =
        if:
            Pistol := Lent[Agent]
            Item := Pistol.GetComponent[item_component]
            # Where it is now. Fails if it was dropped
            Inventory := Item.GetParentInventory[]
        then:
            Removed := Inventory.RemoveItem(Pistol)
            if (Removed.GetError[]):
                Print("Could not take it back")
```

The owner may have moved the item to another inventory, so `GetParentInventory[]` finds where it is now. It fails there if the item was dropped on the ground.

## After removal
A removed item is in no inventory and does not appear in the world. To leave it on the ground, use [Drop](../item_component/Drop.md) on the `item_component` instead. If the item was equipped, removing it also unequips it.

## Store the result first
Passing an item that is not inside returns an error. Store the result in a variable and check it afterwards, as in the example. If you write `RemoveItem(...).GetSuccess[]` in an `if` condition, the removal itself is rolled back when any later condition fails ([rollback](../../../uefn/01_VerseLanguage/FailableRollback.md)).

## Related
- [inventory_component](README.md)
- [Keeping and dropping items](../../../uefn/04_Gameplay_Platform/CustomItemRetentionAndDrop.md)
