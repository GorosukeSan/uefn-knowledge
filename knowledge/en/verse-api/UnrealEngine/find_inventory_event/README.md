# find_inventory_event

> Summary: An event sent downward while `AddItemDistribute` looks for the inventory to use.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## When to use it
Use it when a bag has compartments, such as one for potions and one for ammo, and the right one should be picked automatically. A compartment receives the event and sets `ChosenInventory` to itself when it fits.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

potion_category := class(item_category){}

# Put on the entity of the potion compartment
potion_pocket_component := class<final_super>(component):

    Priority:float = 10.0

    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Search := find_inventory_event[SceneEvent]
            Search.ChosenInventoryPriority < Priority
            IsPotion[Search.ItemComponent]
            Pocket := Entity.GetComponent[inventory_component]
        then:
            set Search.ChosenInventory = option{Pocket}
            set Search.ChosenInventoryPriority = Priority
        false

    IsPotion(Item:item_component)<decides><reads>:void =
        Potions := for (Category : Item.Categories, potion_category[Category]):
            Category
        Potions.Length > 0
```

Refusing an item is the job of [add_item_query_event](../add_item_query_event/README.md), not this event.

## Behavior and notes
On arrival, `ChosenInventory` already held a candidate and the priority was 1.0 (v44.00). Do not assume it is empty; compare priorities and overwrite it only when you win.

## Declaration
```verse
# When adding an item, 'find_inventory_event' is used as a first pass to find the best inventory for an item. It is sent downwards.
# 'add_item_query_event' can be used to veto inventory choices. It is sent upwards.
find_inventory_event<native><public> := class<epic_internal>(scene_event):
    ItemComponent<native><public>:item_component

    var ChosenInventory<native><public>:?inventory_component = external {}

    var ChosenInventoryPriority<native><public>:float = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ItemComponent` | `item_component` | The item looking for a place. |
| `ChosenInventory` | `?inventory_component` | The current candidate. You can replace it. |
| `ChosenInventoryPriority` | `float` | Priority of the current candidate. Compare it yourself and keep the larger. |
