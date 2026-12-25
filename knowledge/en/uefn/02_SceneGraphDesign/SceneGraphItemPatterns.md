# Scene Graph item design patterns (holder, equipped-only logic, consumption, drop)

> Summary: For custom items built on item_component: tracking who holds the item, logic that runs only while equipped, the order of consumption, dropping and cleanup, and making swaps atomic. Uses `ChangeInventoryEvent` / `ChangeEquippedEvent` / `Drop[transform]` / `AddItemDistribute` / `RemoveItem`.
> Applies to: UEFN v44.00

## Problem / Background
- Removing the last item also stops your own component attached to that item.
- If a swap (remove, then grant) fails halfway, only one of the two steps is executed.
- The holder of an item changes whenever it is picked up, released, switched, or destroyed. Resolving the holder once at the start does not keep up.

## Solution

### 1. Minimal pickable item
Just AddComponents a mesh, `item_component` and `fort_item_pickup_interactable_component` to an `entity{}`. Create each component against that `entity{}` (do not move it from another entity; see section 6 of [Attaching several components of the same base to one entity](OneComponentPerBasePerEntity.md)). Put it in the world with `item_component.Drop[transform]`; on failure, AddEntities it as a child of the pedestal. To tell whether it was picked up, check whether a current inventory exists after `ChangeInventoryEvent.Await()`.
- From v43 you can also subclass `held_item_template` in Verse (`my_held_item := class<concrete>(held_item_template){}`). In v43.00, spawning it with `AddEntities` automatically attaches about 10 components, including `item_component` and `fort_item_owner_pose_modifier_component` (for the holder's pose). The pose component is attached to this item, not to the player's character entity. See section 6 of [01_VerseLanguage/ClassAndTypeDesign](../01_VerseLanguage/ClassAndTypeDesign.md).

### 2. Put holder tracking in a base class
```verse
holder_tracker_component<public> := class<abstract><final_super>(component):
    OnSimulate<override>()<suspends>:void =
        loop:
            UpdateHolder()          # OnHolderRemoved / OnHolderAdded only when it changed
            race:
                Item.ChangeEquippedEvent.Await()
                Item.ChangeInventoryEvent.Await()
            Sleep(0.0)
    FindHolder<protected>()<decides><transacts>:agent   # owner / equipper / friendly-item equipper ...
```
If item HUDs and similar things derive from this, cleanup on release or destruction lives in one place.
- The v44.00 release notes announce a fix so that the inventory removal event is delivered after the removal has finished. Read the state assuming the item is already out of the original inventory when the event arrives. Up to v43.12 the event could arrive before the removal finished. The "wait one frame and re-read the holder" step added for older versions is harmless if you keep it, like the `Sleep(0.0)` above.

### 3. Run only while equipped
```verse
OnSimulate<override>()<suspends>:void =
    loop:
        if (Item.IsEquipped[], Agent := FindOwnerAgent[], Player := player[Agent], Input := GetPlayerInput[Player]):
            race:
                AwaitUnequipped()
                RunWhileEquipped(Agent, Input)
        else:
            Item.ChangeEquippedEvent.Await()
```
- `GetPlayerInput` takes a `player` (`/Verse.org/Input`, `<transacts><decides>`). You cannot pass an agent as is. `FindOwnerAgent` is your own helper.
- For input, use `AddInputMapping` plus `GetInputEvents(Action).BeginDetectEvent.Await()`. While the key is held, race Begin and End. Up to v43.12 these two subscriptions were the only input mechanism.
- v44.00 added two more: subscribing the item entity with `player_input.Subscribe(Entity, InputPriorities.Game)` and receiving in the component's `OnReceive`, and `AddMapping`, which holds one mapping per call (a cancelable removes only your own; suited to enabling input only while equipped). Both are `@experimental`, so they cannot be used on an island you publish. See [Scene Graph Input](SceneGraphInputSubscription.md).
- For effects, `Use` the ability of the `fort_item_ability_component` on the same entity against the character entity. To stop it, try `Cancel[]`, and if that fails, `RemoveFromParent`.

### 4. Order of consumption
Use the order "effect, then presentation, then consume (StackSize-1 if stackable; for the last one, RemoveItem then RemoveFromParent)". Spawn the cleanup wait (stopping the presentation, deleting placed objects) as a function outside the component, so it still runs even if the component itself stops. Provide a `UseInterval` to prevent rapid repeats and an `OnUnequipped` hook for release and destruction in the base class.

### 5. Make swaps and upgrades atomic with one `<decides><transacts>` function
- How to write it (put `RemoveItem` / `AddItemDistribute` in one function and make the result failable with `GetSuccess[]`) and manual compensation for currency payments that cannot be rolled back: see [01_VerseLanguage/AtomicTransactions](../01_VerseLanguage/AtomicTransactions.md). If the caller writes `not SwapAndAdd[...]`, it rolls back even on success: see [01_VerseLanguage/FailableRollback](../01_VerseLanguage/FailableRollback.md).
- Item-specific caution: do not swap inside the equip notification (`ChangeEquippedEvent`); wait one frame first.

### 6. Dropping and cleanup
Spawn a prefab, put it in the world with `item_component.Drop[transform]`, and record what you spawned. At the end, `RemoveFromParent` only those not in an inventory. Keep per-element independent rolls and a single batch roll explicitly separate.
- **Pickups made with `Drop[transform]` stack with identical nearby items** (v43.10). Dropping several in a row makes them look like one, and positions shift. To show items one by one, add the item entity to the scene and place it with `SetGlobalTransform`. The pickup logic can stay the standard mechanism (no custom one needed).

### 7. Reading display data
Read icon, rarity and description from the standard components.

### 8. When classes are rebuilt by Push, old items stay in the inventory
- The Push Changes log shows `Verse path '…' has ClassSuper path '…' that is not registered. Nulling out.`, and the classes of custom items and distributing components are rebuilt. Player inventories survive Push and game resets, so two things happen.
  1. The new distributor counts with components of the new class, so it does not count the old items and gives "one more". The count grows with every Push.
  2. The `OnSimulate` of an old item tries to read the discarded class and fails at runtime with `Accessed None trying to read Class`.
- New code cannot recognize old items by Verse type. Countermeasure: have the old code, before it is replaced, remove the items it handed out in `OnEndSimulation` (called on game reset). For what slips through, remove it at the next check using a value that Push does not rebuild on the engine side (such as `description_component.Name`) as a marker.
- **Do not implement "refuse removal"**: if you add an error to `remove_item_query_event` to make an item "unremovable", an item left over with old logic after Push also refuses removal by the new side. It also rejects your own code's `RemoveItem` (swap, collect), because the query event carries no "reason for removal". Instead, watch `ChangeInventoryEvent` for the item leaving the inventory and delete your own entity. When the distributing side removes an item, call `AllowRemoval` first so it is not deleted.
- The removal order is `RemoveItem`, then `Unequip` if that fails, then `RemoveFromParent` if that also fails. Calling `RemoveItem` / `Unequip` inside an `if` condition rolls the removal back on failure; receive the result in a variable and inspect it afterwards.

### 9. Undroppable items
- As of v43.12, Verse has no API that decides "can be dropped". The class settings have "Allow item drop". To control it per item, watch the inventory move notification (`ChangeInventoryEvent`), and if an undroppable item appears in the world, pick it back into the original inventory on the next frame (`PickUp`; if refused, `RemoveFromParent` then `AddItemDistribute`). Remember the first holder, and return the item if it passes to someone else. Items removed with `RemoveItem` during cleanup do not remain in the world, so they are not returned.
- When a prefab is a child of a template, replacing `item_component` with your own component departs from the template's shape and causes a validation error. Use a component that is only added next to the standard `item_component` (an "undroppable" marker). Extend prefabs that have a parent by adding, not replacing.

### 10. A removed item's entity does not disappear; keeping it and returning it preserves component state (remaining amount)
- If you delete the inventory and recreate it from the saved counts, a half-used remaining amount returns to full. Keep entities removed with `RemoveItem` (the entity is not destroyed) per person (discard those of people who left), and when giving them back return only those "not in any inventory". If one was removed after a respawn, return it again. Add from the saved counts only for the shortfall.
- If the remaining amount is held in a component, returning the same entity restores it. When a player leaves the island and re-enters, items are recreated from the saved count, so they come back full (to save the remaining amount, change the shape of the save data).
- For the kinds of runtime errors that occur while items are being held aside, see section 4 of [What you may fetch at initialization, references that go stale on rebuild, and periodic watchdogs](InitializationAndSelfHealing.md) (logic that shrinks after the lifetime ended, logic that touches the component list after removal).

### 11. Granting a custom item far from the origin reverts its icon and name to the default
- When a runtime-created item is given with `AddItemDistribute` farther than 15000cm from the origin, its icon and so on can become the default generic weapon.
- To avoid this condition, place the `item_component` near the holder's character (`PlaceInWorldAt`), then `AddItemDistribute`, and if it does not go in, take it out of the world with `RemoveFromParent`.
```verse
# The outline of the steps only; no body
(Inventory:inventory_component).AddItemNearHolder(NewItem:item_component):void =
    # move position near the holder -> AddItemDistribute -> RemoveFromParent if it did not go in
```

### 12. For a second item, duplicate a working prefab and swap only its contents
1. Duplicate the prefab with Python's `EditorAssetLibrary.duplicate_asset`, import the new mesh and build Verse once (this creates the mesh component class).
2. Swap the mesh of `Default__<prefab>_C` with MCP `RemoveComponent` and `AddComponent`. The arguments are `entity` and `componentClass`, not the component instance.
3. The icon can be written to `icon` of `icon_component` with `ObjectToolset.SetProperties`. The name is a message and cannot be set through MCP; set `description_component.Name` from Verse when granting.
- To tell items apart, add a marker component when granting and check it with `GetComponent`. It works whoever holds it.

### 13. Counting held items: `FindItems(type)` on the inventory under the agent
- Inventories are entity hierarchies: agent → root `inventory_component` → per-kind `inventory_component` → item entity (`item_component`). `FindItems` searches descendant inventories; `GetItems` looks only at that inventory.
- A stackable item is one entity holding several, so add `StackSize` rather than counting entities.

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/Verse }

item_counter_component := class<final_super>(component):
    CountItems(Agent:agent, ItemType:castable_subtype(item_component))<transacts>:int =
        var Total:int = 0
        for:
            Child : Agent.GetEntities()
            Inventory := Child.GetComponent[inventory_component]
            Item : Inventory.FindItems(ItemType)
        do:
            if (Stack := Item.GetComponent[stackable_component]):
                set Total += Stack.StackSize
            else:
                set Total += 1
        Total

    # Caller: check the count and do not grant once the limit is reached
    CanReceive<public>(Agent:agent, ItemType:castable_subtype(item_component), Limit:int)<decides><transacts>:void =
        CountItems(Agent, ItemType) < Limit
```
(type-checked, v44.10)

## Anti-patterns
- Resolving the owner only once at the start of `OnSimulate`.
- Consuming first and then having the following steps stop.

## Related
- [Attaching several components of the same base to one entity](OneComponentPerBasePerEntity.md)
- [Scene Graph Input](SceneGraphInputSubscription.md)
- [What you may fetch at initialization, references that go stale on rebuild, and periodic watchdogs](InitializationAndSelfHealing.md)
- [01_VerseLanguage/ClassAndTypeDesign](../01_VerseLanguage/ClassAndTypeDesign.md)
- [01_VerseLanguage/AtomicTransactions](../01_VerseLanguage/AtomicTransactions.md)
- [01_VerseLanguage/FailableRollback](../01_VerseLanguage/FailableRollback.md)
