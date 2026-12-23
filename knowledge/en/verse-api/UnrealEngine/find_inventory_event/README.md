# find_inventory_event

> Summary: When adding an item, 'find_inventory_event' is used as a first pass to find the best inventory for an item. It is sent downwards. 'add_item_query_event' can be used to veto inventory choices. It is sent upwards.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ItemComponent` | `ItemComponent<native><public>:item_component` |  |
| `ChosenInventory` | `var ChosenInventory<native><public>:?inventory_component = external {}` |  |
| `ChosenInventoryPriority` | `var ChosenInventoryPriority<native><public>:float = external {}` |  |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Does find_inventory_event arrive at the inventory entity on AddItemDistribute (initial value of ChosenInventory)?` → `distribute: find=1:set(prio=1.000000) addQ=3(mine) removeQ=0 equipQ=0 unequipQ=0`

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
