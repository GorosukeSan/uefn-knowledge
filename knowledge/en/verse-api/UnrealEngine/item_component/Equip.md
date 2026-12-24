# item_component.Equip

> Summary: Equips the item. Use it to make a player hold a weapon you just gave them, or switch to a certain tool.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Attempts to equip this item within the inventory it is currently in.
# Fails if not in an inventory or if equip_item_query_event contains any errors after querying.
Equip<final><native><public>()<transacts>:result(false, []equip_item_error)
```

## How to use it
The item must already be in an inventory. This example switches to the next item in the weapon hotbar on each press.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Switches whoever presses the button to the next item in the weapon hotbar
next_weapon_device := class(creative_device):
    @editable
    SwitchButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        SwitchButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        for (Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
            EquipNext(Hotbar)

    EquipNext(Hotbar:fort_inventory_weapon_hotbar_component):void =
        Items := for (ItemEntity : Hotbar.GetItems(), Item := ItemEntity.GetComponent[item_component]):
            Item
        # Starts from the first item when nothing is held
        var NextIndex:int = 0
        for (Index -> Item : Items, Item.IsEquipped[]):
            set NextIndex = Index + 1
        if (Next := Items[NextIndex] or Items[0]):
            Next.Equip()
```

A player's weapons are not on the player itself but in a [fort_inventory_weapon_hotbar_component](../../Fortnite/fort_inventory_weapon_hotbar_component/README.md) among its descendants. Find it with `FindDescendantComponents` and take each `item_component` from its contents.

## Reading the result
`Equip` is not called with `[]`; it returns a `result`. To check it, write `Result := Item.Equip()` and then `if (Result.GetSuccess[])`.

It returns an error when the item is outside any inventory, or when the container refuses. Check that you are not equipping an item you have not given out yet. Calling it on an equipped item succeeds, but `EquipItemEvent` does not fire again (v44.00).

## The previous item may stay equipped
Equipping two items in a row in a custom inventory left the first one equipped too (v44.00). To allow only one, take the equipped items from `GetEquippedItems()` and `Unequip` them before equipping the next. `GetEquippedItems` cannot be called inside an `if` or `for` condition, so store the result in a variable first.

## Related
- [item_component](README.md)
- [Weapon hotbar slots](../../../uefn/04_Gameplay_Platform/InventorySlots.md)
