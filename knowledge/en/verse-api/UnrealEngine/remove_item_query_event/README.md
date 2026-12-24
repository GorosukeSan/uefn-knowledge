# remove_item_query_event

> Summary: An event that asks "may this leave?" right before an item leaves an inventory. Refuse it and the item can be neither dropped nor taken.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## When to use it
Use it for items that cannot be let go, like cursed gear. You handle it the same way as [add_item_query_event](../add_item_query_event/README.md), and this one also reached a component on the item's own entity (v44.00).

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

cursed := class<computes>(remove_item_error){}

# An item that cannot be let go (put it on the same entity as item_component)
cursed_item_component<public> := class<final_super>(component):
    Reject:cursed = cursed{}
    var Locked:logic = true

    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Locked?
            Query := remove_item_query_event[SceneEvent]
        then:
            Query.AddError(Reject)
        false

    # Call this before collecting the item
    Unlock<public>():void =
        set Locked = false
```

## Behavior and notes
Refusing does not stop only the player's own drop; `RemoveItem` in your code stops too. Always keep a switch like `Unlock` so you can release the item before collecting it.

If you only want to prevent dropping, returning the item after it falls is easier than refusing ([keeping and dropping items](../../../uefn/04_Gameplay_Platform/CustomItemRetentionAndDrop.md)).

## Declaration
```verse
# Can be used to veto item removal. Sent upwards from the inventory (to its ancestors) and downwards from the item entity (to its children).
remove_item_query_event<native><public> := class<epic_internal>(scene_event):
    Item<native><public>:item_component

    Inventory<native><public>:inventory_component

    var<private> Errors<native><public>:[]remove_item_error = external {}

    AddError<public>(Error:remove_item_error):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Item` | `item_component` | The item about to leave. |
| `Inventory` | `inventory_component` | The inventory it is in. |
| `Errors` | `[]remove_item_error` | Reasons given so far. |

## Functions
| Function | Description |
| --- | --- |
| `AddError` | Refuses, with a reason. |
