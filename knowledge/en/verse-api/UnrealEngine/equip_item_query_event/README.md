# equip_item_query_event

> Summary: When equipping an item, 'equip_item_query_event' can be used to veto the equip. It is sent upwards from the inventory (to its ancestors) and downwards from the item entity (to its children).
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
# When equipping an item, 'equip_item_query_event' can be used to veto the equip. It is sent upwards from the inventory (to its ancestors) and downwards from the item entity (to its children).
equip_item_query_event<native><public> := class(scene_event):
    Item<native><public>:item_component

    var<private> Errors<native><public>:[]equip_item_error = external {}

    AddError<public>(Error:equip_item_error):void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Item` | `Item<native><public>:item_component` |  |
| `Errors` | `var<private> Errors<native><public>:[]equip_item_error = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [AddError](AddError.md) |  |
