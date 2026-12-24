# equip_item_query_event

> Summary: An event that asks "may this be equipped?" right before an item is drawn.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## When to use it
Use it for weapons a player may carry but not draw until a condition is met: level too low, still charging, reserved for one team. If they should not pick it up at all, refuse [add_item_query_event](../add_item_query_event/README.md) instead.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

charging := class<computes>(equip_item_error){}

# Cannot be equipped until charged (put it on the same entity as item_component)
charged_item_component<public> := class<final_super>(component):
    @editable
    ChargeSeconds:float = 10.0

    Reject:charging = charging{}
    var Ready:logic = false

    OnSimulate<override>()<suspends>:void =
        Sleep(ChargeSeconds)
        set Ready = true

    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Query := equip_item_query_event[SceneEvent]
            not Ready?
        then:
            Query.AddError(Reject)
        false
```

It reached both a component on the item's entity and one on the inventory's entity. When refused, `IsEquipped[]` keeps failing (v44.00). It also arrives when someone only checks with `CanEquip`, so only decide here.

## Declaration
```verse
# When equipping an item, 'equip_item_query_event' can be used to veto the equip. It is sent upwards from the inventory (to its ancestors) and downwards from the item entity (to its children).
equip_item_query_event<native><public> := class(scene_event):
    Item<native><public>:item_component

    var<private> Errors<native><public>:[]equip_item_error = external {}

    AddError<public>(Error:equip_item_error):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Item` | `item_component` | The item about to be equipped. |
| `Errors` | `[]equip_item_error` | Reasons given so far. |

## Functions
| Function | Description |
| --- | --- |
| `AddError` | Refuses, with a reason. |
