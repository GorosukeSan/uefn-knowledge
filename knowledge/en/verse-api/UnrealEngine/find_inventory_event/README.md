# find_inventory_event

> Summary: When adding an item, 'find_inventory_event' is used as a first pass to find the best inventory for an item. It is sent downwards. 'add_item_query_event' can be used to veto inventory choices. It is sent upwards.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
# When adding an item, 'find_inventory_event' is used as a first pass to find the best inventory for an item. It is sent downwards.
# 'add_item_query_event' can be used to veto inventory choices. It is sent upwards.
find_inventory_event<native><public> := class<epic_internal>(scene_event):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ItemComponent` | `ItemComponent<native><public>:item_component` |  |
| `ChosenInventory` | `var ChosenInventory<native><public>:?inventory_component = external {}` |  |
| `ChosenInventoryPriority` | `var ChosenInventoryPriority<native><public>:float = external {}` |  |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
