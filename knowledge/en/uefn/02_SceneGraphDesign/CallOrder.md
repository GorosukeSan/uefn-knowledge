# The order in which component and inventory callbacks run

> Summary: Measured call order, for when OnBeginSimulation runs twice and work gets duplicated, or you are not sure where equip logic belongs.
> Applies to: UEFN v44.10 | Confidence: Verified (order of AddItem, RemoveItem and Equip; unequip on elimination and re-equip on respawn). The rest was checked once. The sample code is type-checked only and was not run in UEFN in this form

## Problem / Background
Adding, removing and equipping each trigger several hooks and events. All of them finish in the same frame, before the function you called returns.

## Solution

### Sample
(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Attach to an item entity. Turns on the light on the same entity only while equipped
equipped_light_component<public> := class<final_super>(component):
    var Subscription:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        # Cancel the old subscription first so repeated calls do not pile up
        Unsubscribe()
        if (Item := Entity.GetComponent[item_component]):
            set Subscription = option{Item.ChangeEquippedEvent.Subscribe(OnEquippedChanged)}
            # Apply the current state in case we were restarted
            if (Item.IsEquipped[]):
                SetLight(true)
            else:
                SetLight(false)

    OnEndSimulation<override>():void =
        Unsubscribe()
        SetLight(false)
        (super:)OnEndSimulation()

    OnEquippedChanged(Result:change_equipped_result):void =
        SetLight(Result.IsItemEquipped)

    SetLight(IsOn:logic):void =
        for (Light : Entity.GetComponents(), Lamp := sphere_light_component[Light]):
            if (IsOn?):
                Lamp.Enable()
            else:
                Lamp.Disable()

    Unsubscribe():void =
        if (Old := Subscription?):
            Old.Cancel()
        set Subscription = false
```

This component turns on the light on an item entity only while the item is equipped. A component on an item stops and starts again on every `AddItem`, so `OnBeginSimulation` runs more than once.

Subscribing naively would add one subscription per call. The code cancels the previous subscription first and cleans up in `OnEndSimulation`. Start and stop "only while equipped" logic with `ChangeEquippedEvent`: it arrives in pairs even across elimination and respawn.

### How to place it
1. Prepare an item entity with `item_component` and `sphere_light_component`.
2. Attach `equipped_light_component` to it.
3. `AddItem` it into an inventory and `Equip` it.

### The order
| Operation | Order |
|---|---|
| `AddEntities` / `AddComponents` | `OnAddedToScene` on all → `OnBeginSimulation` and the start of `OnSimulate` one by one → first tick next frame |
| `RemoveFromParent` / `RemoveFromEntity` | `OnSimulate` canceled (`defer`) → `OnEndSimulation` → `OnRemovingFromScene` after all are done |
| `AddEntities` to another parent | All of the removal → all of the adding. `OnBeginSimulation` runs again |
| `AddItem` | `add_item_query_event` → the item's `ChangeInventoryEvent` → the item's components start → `AddItemEvent` |
| `Equip` | `equip_item_query_event` → `ChangeEquippedEvent` → `EquipItemEvent` |
| `Unequip` | `unequip_item_query_event` → `ChangeEquippedEvent` → `UnequipItemEvent` |
| `RemoveItem` while equipped | `remove_item_query_event` → the two unequip events → the item's components stop → `ChangeInventoryEvent` → `RemoveItemEvent` |

### Component hooks
Parents started before children, and children ended first. The order within one stage is not officially guaranteed. `OnSimulate` runs up to its first wait right after its own `OnBeginSimulation`, before later components get theirs.

### Orders to watch in inventories
- `AddItem` on an item that is not placed anywhere makes its components start, stop and start again.
- The query `add_item_query_event` arrives twice per `AddItem`. `CanAddItem` sends it too.
- `CanEquip` and `CanRemoveItem` send only the query, no events.
- When switching on the hotbar, "the old one was unequipped" comes before "the new one was equipped".
- Moving to another inventory sends `ChangeInventoryEvent` twice: from the source to none, then from none to the destination.

### Elimination and respawn (player hotbar)
The item is unequipped inside the call that eliminates the player. It stays in the hotbar and its components keep running. After about 3.7 seconds the player respawns and the same item is equipped again automatically.

Nothing is called on components added to the player itself. They do attach to inventory entities (those with `inventory_component`) and keep running through elimination and respawn.

### Variations

#### See the order yourself
(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Prints the order of the hooks. Attach to a parent and a child entity and compare
hook_log_component<public> := class<final_super>(component):
    @editable
    Label:string = "A"

    OnAddedToScene<override>():void =
        (super:)OnAddedToScene()
        Print("{Label}: Added")

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("{Label}: Begin")

    OnSimulate<override>()<suspends>:void =
        defer:
            Print("{Label}: Simulate canceled")
        Print("{Label}: Simulate")
        Sleep(Inf)

    OnEndSimulation<override>():void =
        Print("{Label}: End")
        (super:)OnEndSimulation()

    OnRemovingFromScene<override>():void =
        Print("{Label}: Removing")
        (super:)OnRemovingFromScene()
```

Attach it to a parent and a child entity with different Labels and follow the log. Try `RemoveFromParent` and moving to another parent too.

### What was confirmed
- Verified (v44.10): the order for `AddItem`, `RemoveItem` and `Equip`; elimination unequips and respawn re-equips; components do not attach to a player.
- Checked once (one player): the other rows.
- Type-checked (v44.10): the sample code.
- Unverified: the samples as assembled here (including how the light turns on), two or more players, across rounds, real weapons.

## Anti-patterns
- Writing one-time setup in the `OnBeginSimulation` of an item component. Use `AddItemEvent` or `ChangeInventoryEvent`.
- Counting or consuming things inside a query. It arrives twice; only decide whether to refuse.
- Not cleaning up in `OnEndSimulation` what you made in `OnBeginSimulation`. Every reparent calls both, so things pile up.

## Related
- [PlayerEntity](PlayerEntity.md)
- [StandardEntities](StandardEntities.md)
- [ComponentLifecycle](ComponentLifecycle.md)
- [Equip](../../verse-api/UnrealEngine/item_component/Equip.md)
- [AddItem](../../verse-api/UnrealEngine/inventory_component/AddItem.md)
