# add_item_query_event

> Summary: An event that asks "may this go in?" right before an item is added. Refuse it and the item can be neither picked up nor given.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## When to use it
Use it for limits such as one key per person or a team that may not carry guns. Unlike taking the item away afterwards, the player never holds it even for a moment.

## How to use it
Put a component on the weapon hotbar's entity and handle it in `OnReceive`. Components cannot be attached to the player's own entity, so wait on the inventory below it.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Armory }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# The key item
gate_key := class<concrete>(held_item_template){}

already_has_key := class<computes>(add_item_error){}

# Goes on the weapon hotbar's entity
one_key_rule_component := class<final_super>(component):

    Reject:already_has_key = already_has_key{}

    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Query := add_item_query_event[SceneEvent]
            gate_key[Query.Item.Entity]
            HasKey[]
        then:
            Query.AddError(Reject)
        false

    HasKey()<decides><transacts>:void =
        Keys := for (Key : Entity.FindDescendantEntities(gate_key)):
            Key
        Keys.Length > 0

# Attaches one_key_rule_component to everyone
one_key_rule_device := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        Playspace.PlayerAddedEvent().Subscribe(Attach)
        for (Player : Playspace.GetPlayers()):
            Attach(Player)

    Attach(Player:player):void =
        spawn{AttachWhenReady(Player)}

    # The hotbar may not exist right after joining, so keep looking for about 10 seconds
    AttachWhenReady(Player:player)<suspends>:void =
        for (Try := 1..20, Player.IsActive[]):
            for (Hotbar : Player.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
                AttachTo(Hotbar.Entity)
            Sleep(0.5)

    AttachTo(HotbarEntity:entity):void =
        if (not HotbarEntity.GetComponent[one_key_rule_component]):
            HotbarEntity.AddComponents(array{one_key_rule_component{Entity := HotbarEntity}})
```

Place `one_key_rule_device` in the level and the rule applies to everyone, including players who join later. The reason you pass to `AddError` is your own subclass of `add_item_error`. The event itself is `<epic_internal>`, so you cannot create and send one yourself.

## Behavior and notes
When refused, both `AddItem` and `CanAddItem` return an error (v44.00). The query also arrives when someone only checks with `CanAddItem`, and it arrived twice for one `AddItem` (v44.10). Only decide here; do not count or play sounds.

The digest says it is also sent from the item's entity to its children. However, a component on the item never received it (v44.00). Handle it on the inventory's side.

Return `false` from `OnReceive`. Returning `true` keeps it from reaching the entities above.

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
| Field | Type | Description |
| --- | --- | --- |
| `Item` | `item_component` | The item about to go in. |
| `Inventory` | `inventory_component` | The inventory it would go into. |
| `Errors` | `[]add_item_error` | Reasons given so far. If empty, the item goes in. |

## Functions
| Function | Description |
| --- | --- |
| `AddError` | Refuses, with a reason. |

## Related
- [item_component](../item_component/README.md)
- [Call order](../../../uefn/02_SceneGraphDesign/CallOrder.md)
