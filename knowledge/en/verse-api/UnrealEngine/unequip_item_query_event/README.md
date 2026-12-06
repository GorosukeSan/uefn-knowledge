# unequip_item_query_event

> Summary: When unequipping an item, 'unequip_item_query_event' can be used to veto the unequip. It is sent upwards from the inventory (to its ancestors) and downwards from the item entity (to its children).
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Itemization`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# When unequipping an item, 'unequip_item_query_event' can be used to veto the unequip. It is sent upwards from the inventory (to its ancestors) and downwards from the item entity (to its children).
unequip_item_query_event<native><public> := class(scene_event):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Item` | `Item<native><public>:item_component` |  |
| `Errors` | `var<private> Errors<native><public>:[]unequip_item_error = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [AddError](AddError.md) |  |
