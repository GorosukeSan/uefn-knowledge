# Scene Graph item design patterns (holder, equipped-only logic, consumption, drop)

> Summary: For custom items built on item_component: tracking who holds the item, logic that runs only while equipped, the order of consumption, dropping and cleanup, and making swaps atomic. Uses `ChangeInventoryEvent` / `ChangeEquippedEvent` / `Drop[transform]` / `AddItemDistribute` / `RemoveItem`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (each section gives its own version and confidence; the in-editor sections stay at their v43.x checks)

## Problem / Background
- Removing the last item also stops your own component attached to that item.
- If a swap (remove, then grant) fails halfway, only one of the two steps is executed.
- The holder of an item changes whenever it is picked up, released, switched, or destroyed. Resolving the holder once at the start does not keep up.

## Solution

### 1. Minimal pickable item
Just AddComponents a mesh, `item_component` and `fort_item_pickup_interactable_component` to an `entity{}`. Create each component against that `entity{}` (do not move it from another entity; see section 6 of [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)). Put it in the world with `item_component.Drop[transform]`; on failure, AddEntities it as a child of the pedestal. To tell whether it was picked up, check whether a current inventory exists after `ChangeInventoryEvent.Await()`.
- From v43 you can also subclass `held_item_template` in Verse (`my_held_item := class<concrete>(held_item_template){}`). Spawning it with `AddEntities` automatically attached about 10 components, including `item_component` and `fort_item_owner_pose_modifier_component` (for the holder's pose) (Partially verified (v43.00)). The pose component is attached to this item, not to the player's character entity. Whether the pose actually changes when the item is held was not checked as of v43.00. See section 6 of [01_VerseLanguage/ClassAndTypeDesign](../01_VerseLanguage/ClassAndTypeDesign.md).

### 2. Put holder tracking in a base class
```verse
# fragment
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
- The v44.00 release notes announce a fix so that the inventory removal event is delivered after the removal has finished (not checked in the editor). Read the state assuming the item is already out of the original inventory when the event arrives. Up to v43.12 the event could arrive before the removal finished. The "wait one frame and re-read the holder" step added for older versions is harmless if you keep it, like the `Sleep(0.0)` above.

### 3. Run only while equipped
```verse
# fragment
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
- v44.00 added two more: subscribing the item entity with `player_input.Subscribe(Entity, InputPriorities.Game)` and receiving in the component's `OnReceive`, and `AddMapping`, which holds one mapping per call (a cancelable removes only your own; suited to enabling input only while equipped). Both are `@experimental` (declared in the digest), so they cannot be used on an island you publish. See [SceneGraphInputSubscription](SceneGraphInputSubscription.md).
- For effects, `Use` the ability of the `fort_item_ability_component` on the same entity against the character entity. To stop it, try `Cancel[]`, and if that fails, `RemoveFromParent`.

### 4. Order of consumption
Use the order "effect, then presentation, then consume (StackSize-1 if stackable; for the last one, RemoveItem then RemoveFromParent)". Spawn the cleanup wait (stopping the presentation, deleting placed objects) as a function outside the component, so it still runs even if the component itself stops. Provide a `UseInterval` to prevent rapid repeats and an `OnUnequipped` hook for release and destruction in the base class.

### 5. Make swaps and upgrades atomic with one `<decides><transacts>` function
- How to write it (put `RemoveItem` / `AddItemDistribute` in one function and make the result failable with `GetSuccess[]`) and manual compensation for currency payments that cannot be rolled back: see [01_VerseLanguage/AtomicTransactions](../01_VerseLanguage/AtomicTransactions.md). If the caller writes `not SwapAndAdd[...]`, it rolls back even on success: see [01_VerseLanguage/FailableRollback](../01_VerseLanguage/FailableRollback.md).
- Item-specific caution: do not swap inside the equip notification (`ChangeEquippedEvent`); wait one frame first.

### 6. Dropping and cleanup
Spawn a prefab, put it in the world with `item_component.Drop[transform]`, and record what you spawned. At the end, `RemoveFromParent` only those not in an inventory. Keep per-element independent rolls and a single batch roll explicitly separate.
- **Pickups made with `Drop[transform]` stack with identical nearby items** (Partially verified (v43.10)). Dropping 5 looked like 1 (stack of 4), and positions shifted, so it was reported as "does not drop". To show items one by one, add the item entity to the scene and place it with `SetGlobalTransform`. The pickup logic can stay the standard mechanism (no custom one needed).

### 7. Reading display data
Read icon, rarity and description from the standard components. Whether you can read them by spawning the prefab temporarily (without putting it in the world) from an entity outside the scene is unverified.

### 8. When classes are rebuilt by Push, old items stay in the inventory (Partially verified (log timeline and a re-log after the fix only))
- The Push Changes log shows `Verse path '…' has ClassSuper path '…' that is not registered. Nulling out.`, and the classes of custom items and distributing components are rebuilt. Player inventories survive Push and game resets, so two things happen.
  1. The new distributor counts with components of the new class, so it does not count the old items and gives "one more". The count grows with every Push.
  2. The `OnSimulate` of an old item tries to read the discarded class and fails at runtime with `Accessed None trying to read Class` (around 20 seconds after start).
- New code cannot recognize old items by Verse type. Countermeasure: have the old code, before it is replaced, remove the items it handed out in `OnEndSimulation` (called on game reset). For what slips through, remove it at the next check using a value that Push does not rebuild on the engine side (such as `description_component.Name`) as a marker.
- **Do not implement "refuse removal"**: if you add an error to `remove_item_query_event` to make an item "unremovable", an item left over with old logic after Push also refuses removal by the new side. It also rejects your own code's `RemoveItem` (swap, collect), because the query event carries no "reason for removal". Instead, watch `ChangeInventoryEvent` for the item leaving the inventory and delete your own entity. When the distributing side removes an item, call `AllowRemoval` first so it is not deleted.
- The removal order is `RemoveItem`, then `Unequip` if that fails, then `RemoveFromParent` if that also fails. Calling `RemoveItem` / `Unequip` inside an `if` condition rolls the removal back on failure; receive the result in a variable and inspect it afterwards.

### 9. Undroppable items: player-initiated drops do not go through an overridden `Drop` (Unverified)
- There is an observation that overriding `Drop` of `item_component` does not stop a player-initiated drop (not confirmed in actual play). Watch the inventory move notification (`ChangeInventoryEvent`), and if an undroppable item appears in the world, pick it back into the original inventory on the next frame (`PickUp`; if refused, `RemoveFromParent` then `AddItemDistribute`). Remember the first holder, and return the item if it passes to someone else. Items removed with `RemoveItem` during cleanup do not remain in the world, so they are not returned.
- Another idea is to detect that the item fell into the world by `OnAddedToScene` plus a failing `GetRootAgent`. Unverified (the firing conditions are based on the description).
- The class settings have "Allow item drop", but as of v43.12 Verse has no API that decides "can be dropped". For a "cannot buy if you already hold the same item" check, compare the same kind by type, and skip it if the granted item has a `stackable_component`.
- When a prefab is a child of a template, replacing `item_component` with your own component departs from the template's shape and causes a validation error. Use a component that is only added next to the standard `item_component` (an "undroppable" marker). Extend prefabs that have a parent by adding, not replacing.

### 10. A removed item's entity does not disappear; keeping it and returning it preserves component state (remaining amount) (Partially verified (implementation and read-back; not checked in the editor))
- If you delete the inventory on every entry and recreate it from the saved counts, a half-used remaining amount returns to full. Keep entities removed with `RemoveItem` (the entity is not destroyed) per person (discard those of people who left), and on exit return only those "not in any inventory". If one was removed after a respawn, return it again. Add from the saved counts only for the shortfall.
- If the remaining amount is held in a component, returning the same entity restores it. When a player leaves the island and re-enters, items are recreated from the saved count, so they come back full (to save the remaining amount, change the shape of the save data).
- For the kinds of runtime errors that occur while items are being held aside, see section 4 of [InitializationAndSelfHealing](InitializationAndSelfHealing.md) (logic that shrinks after the lifetime ended, logic that touches the component list after removal).

### 11. Granting a custom item far from the origin reverts its icon and name to the default (known bug. Partially verified (there are reports, and the log trend agrees). The effect of the fix is not checked in the editor)
- When a runtime-created item is given with `AddItemDistribute` farther than 15000cm from the origin, its icon and so on become the default generic weapon (this matches the culling distance). It happened often on first load on an island whose spawn point just after joining is far from the origin. There are also reports that the `icon_component` texture is not read when far away, and not read regardless of distance for players who join midway.
- Workaround: place the `item_component` near the holder's character (`PlaceInWorldAt`), then `AddItemDistribute`, and if it does not go in, take it out of the world with `RemoveFromParent`.
```verse
# fragment (the outline of the steps only; no body)
(Inventory:inventory_component).AddItemNearHolder(NewItem:item_component):void =
    # move position near the holder -> AddItemDistribute -> RemoveFromParent if it did not go in
```

### 12. For a second item, duplicate a working prefab and swap only its contents (partially verified (v44.00 editor); how it looks when held was not checked in a live session)
1. Duplicate the prefab with Python's `EditorAssetLibrary.duplicate_asset`, import the new mesh and build Verse once (this creates the mesh component class).
2. Swap the mesh of `Default__<prefab>_C` with MCP `RemoveComponent` and `AddComponent`. The arguments are `entity` and `componentClass`, not the component instance.
3. The icon can be written to `icon` of `icon_component` with `ObjectToolset.SetProperties`. The name is a message and cannot be set through MCP; set `description_component.Name` from Verse when granting.
- To tell items apart, add a marker component when granting and check it with `GetComponent`. It works whoever holds it.

### 13. Counting held items: `FindItems(type)` on the inventory under the agent (type-checked only; behaviour unverified)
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
- [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)
- [SceneGraphInputSubscription](SceneGraphInputSubscription.md)
- [InitializationAndSelfHealing](InitializationAndSelfHealing.md)
- [01_VerseLanguage/ClassAndTypeDesign](../01_VerseLanguage/ClassAndTypeDesign.md)
- [01_VerseLanguage/AtomicTransactions](../01_VerseLanguage/AtomicTransactions.md)
- [01_VerseLanguage/FailableRollback](../01_VerseLanguage/FailableRollback.md)
