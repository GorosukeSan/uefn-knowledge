# add_item_query_event

> Summary: When adding an item, 'find_inventory_event' is used as a first pass to find the best inventory for an item. It is sent downwards. 'add_item_query_event' can be used to veto inventory choices, sent upwards from the inventory (to its ancestors) and downwards from the item entity (to its children).
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
# When adding an item, 'find_inventory_event' is used as a first pass to find the best inventory for an item. It is sent downwards.
# 'add_item_query_event' can be used to veto inventory choices, sent upwards from the inventory (to its ancestors) and downwards from the item entity (to its children).
add_item_query_event<native><public> := class<epic_internal>(scene_event):
    Item<native><public>:item_component

    Inventory<native><public>:inventory_component

    var<private> Errors<native><public>:[]add_item_error = external {}

    AddError<public>(Error:add_item_error):void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Item` | `Item<native><public>:item_component` |  |
| `Inventory` | `Inventory<native><public>:inventory_component` |  |
| `Errors` | `var<private> Errors<native><public>:[]add_item_error = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [AddError](AddError.md) |  |

## Behavior summary
- A component attached to the item's entity never received the AddItem query (add_item_query_event) (addQ=0). This does not match the digest's "also sent downward from the item's entity" (partially verified).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `add_item_query_event received by a component attached to the item's entity (is the Inventory the destination?)` → `spyOnItemEntity: find=0:- addQ=0(-) removeQ=0 equipQ=0 unequipQ=0`

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
