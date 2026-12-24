# unequip_item_query_event

> Summary: An event that asks "may this be put away?" right before an equipped item is stowed.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## When to use it
Use it to block weapon swaps while charging, or to keep weapons away while a player carries a flag. When refused, the item stayed equipped (v44.00).

You handle it like [equip_item_query_event](../equip_item_query_event/README.md); only the type you cast to and the parent of the reason (`unequip_item_error`) differ. If you keep refusing, the player can never switch to another weapon, so always decide when it ends.

## Declaration
```verse
# When unequipping an item, 'unequip_item_query_event' can be used to veto the unequip. It is sent upwards from the inventory (to its ancestors) and downwards from the item entity (to its children).
unequip_item_query_event<native><public> := class(scene_event):
    Item<native><public>:item_component

    var<private> Errors<native><public>:[]unequip_item_error = external {}

    AddError<public>(Error:unequip_item_error):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Item` | `item_component` | The item about to be put away. |
| `Errors` | `[]unequip_item_error` | Reasons given so far. |

## Functions
| Function | Description |
| --- | --- |
| `AddError` | Refuses, with a reason. |
