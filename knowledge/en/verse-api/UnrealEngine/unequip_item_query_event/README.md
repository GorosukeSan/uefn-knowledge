# unequip_item_query_event

> Summary: When unequipping an item, 'unequip_item_query_event' can be used to veto the unequip. It is sent upwards from the inventory (to its ancestors) and downwards from the item entity (to its children).
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
# When unequipping an item, 'unequip_item_query_event' can be used to veto the unequip. It is sent upwards from the inventory (to its ancestors) and downwards from the item entity (to its children).
unequip_item_query_event<native><public> := class(scene_event):
    Item<native><public>:item_component

    var<private> Errors<native><public>:[]unequip_item_error = external {}

    AddError<public>(Error:unequip_item_error):void = external {}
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
