# Retaining, holding and drop control for custom items

> Summary: Causes and fixes for custom items made in Verse that "multiply", "disappear", "get their remaining amount reset" or "get dropped" across Push Changes, team changes, entering and leaving a zone, and drops. The runtime error `Accessed None trying to read Class` is covered here too. Use it when designing how items are handed out, held, or made undroppable. For the basics of granting and removing see [ItemsInventoryAndClassSetup](ItemsInventoryAndClassSetup.md).
> Applies to: UEFN v43.12 | Confidence: Partially verified (live-session logs, code reading and builds are mixed; lower-confidence items carry their own marker)

## Problem / Background
- A player's inventory persists across Push Changes and game resets. Verse classes are recreated on Push, so items of the old class remain in the inventory.
- Team changes and entering or leaving a zone make items disappear or be recreated.
- A drop by player action does not go through an override of Verse's `Drop`.

## Solution

### 1. Old items remain after Push Changes, multiply, and cause runtime errors (Partially verified (v43.10))
- The Push log shows `Verse path '…' has ClassSuper path '…' that is not registered. Nulling out.` and the classes of custom items and distribution components are recreated.
- Symptom 1: the new distributor counts by the new class's component, so it does not count old items and "hands out one more". It grows with every Push.
- Symptom 2: the old item's `OnSimulate` tries to read the discarded class and hits the runtime error `Accessed None trying to read Class` (around 20 seconds after start).
- New code cannot recognize old items by Verse type. Countermeasures:
  - The old code, before it is replaced, removes the items it handed out in `OnEndSimulation` (called on game reset).
  - For what it misses, use a value on the engine side that Push does not recreate (such as `description_component.Name`) as a marker and remove them at the next check.

### 2. Not "refuse removal" but "put it back if dropped / delete itself if discarded" (Verified (v43.10; live session and build))
- Avoid building it by adding an error to `remove_item_query_event` to refuse removal. After Push, an item left running old logic refused removal and the new side could not remove it. Because the notification does not include the reason for removal, it even refuses the code's own `RemoveItem` (swapping or collecting).
- The removal procedure on the distributor side: call the removal permission first, then `RemoveItem` → if it fails `Unequip` → if that also fails `RemoveFromParent`. Calling `RemoveItem` / `Unequip` inside an if or not condition rolls the removal back on failure, so receive the result in a variable and then inspect it ([01_VerseLanguage/FailableRollback](../01_VerseLanguage/FailableRollback.md)).
- **Undroppable items**: a drop by player action does not go through an override of Verse's `Drop`. Choose one of these:
  1. Use the class designer's "Allow Item Drop (`bAllowItemDrop`)" (before the change it is "do not override"; for reading it back see section 2 of [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)). Verse has no API that decides "can it be dropped" as of v43.12.
  2. Watch the inventory movement notification (`ChangeInventoryEvent`), and when an undroppable item appears in the world, pick it back up to the original owner on the next frame (remember the owner as the first person to hold it, and return it if it goes to someone else). Build-verified (v43.12). Detecting that it appeared in the world with `OnAddedToScene` (`GetRootAgent` fails), and the order of `RemoveFromParent` then `AddItemDistribute` if it cannot be picked up, have not been observed in a live session. Things removed with `RemoveItem` during cleanup do not remain in the world, so they are not returned.
- For prefabs with a parent (such as a weapon template), do not replace `item_component` with another component. It leaves the shape of the template's children and causes a validation error. Add an extension component (the mark that makes it undroppable) next to the standard `item_component`. Partially verified (0 errors in the island validation).
- "Cannot buy if you already hold the same item (except stackable)": judge same kind by type, and skip the check if the item being granted has a `stackable_component`.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Itemization }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Removal order used by the side that granted the item
given_item_remover_component<public> := class<final_super>(component):
    var Given:[]entity = array{}

    Remember(Item:entity):void =
        set Given += array{Item}

    OnEndSimulation<override>():void =
        for (Item : Given):
            Remove(Item)
        set Given = array{}
        (super:)OnEndSimulation()

    Remove(ItemEntity:entity):void =
        if (Item := ItemEntity.GetComponent[item_component]):
            TakeOut(Item, ItemEntity)
            if (Item.GetParentInventory[]):
                # Still in the inventory: unequip, then try to take it out again
                UnequipResult := Item.Unequip()
                if (UnequipResult.GetError[]):
                    Print("[item_remover] Could not unequip")
                TakeOut(Item, ItemEntity)
            # Judge by whether it is still attached, not by the result of Unequip
            if (ItemEntity.GetParent[]):
                Print("[item_remover] Could not take it out, so detach it from the hierarchy")
                ItemEntity.RemoveFromParent()

    # Keep the result in a variable. Calls inside a condition roll back on failure
    TakeOut(Item:item_component, ItemEntity:entity):void =
        if (Inventory := Item.GetParentInventory[]):
            RemoveResult := Inventory.RemoveItem(ItemEntity)
            if (RemoveResult.GetError[]):
                Print("[item_remover] RemoveItem failed")
```

This writes out steps 2 to 4 above. A successful `Unequip` does not mean the item is out, though. In a v44.00 session it succeeded even on an item that was not equipped ([Unequip](../../verse-api/UnrealEngine/item_component/Unequip.md)), and it only unequips: the item stays in the inventory. So the code tries `RemoveItem` again after `Unequip`, and calls `RemoveFromParent` if the entity still has a parent.

Call `Remember` right after granting an item. Add your own removal permission call at the top of `Remove`.

### 3. Deleting and recreating inventory on zone entry/exit resets partially used amounts
- If you delete the inventory on every entry and recreate it from saved counts, the remaining amount returns to full (a half-used consumable item).
- Hold the entities removed with `RemoveItem` (the entity is not destroyed) per person (discard those of people who left), and on exit return "only those not in any inventory" (again if removed after respawn). Add only the shortfall from the saved counts. If the remaining amount is held in the component, it comes back with the same entity. Unverified (implementation and read-back only; not observed in a live session).
- When a player leaves the island and rejoins, items are recreated from the saved count, so they are full. To save the remaining amount too, the shape of the save data has to change (add only; [SaveDataOperations](SaveDataOperations.md)).
- Runtime error patterns found with the holding approach:
  1. The shrinking logic still touches a placed object after it expired from its lifetime → check `IsInScene` after waits and every frame.
  2. A spawned task still touches the component list after the item was removed → set an end flag in `OnEndSimulation` and race the task against "wait for end".
  3. A loop spawned from `OnBeginSimulation` keeps running after the component ends and hits "not valid (pending kill)" → run it from `OnSimulate`.

### 4. Items created at runtime and granted more than 150 m from the origin revert to the default icon and name (Partially verified (v43.10). Matches Epic's known issue report and the log pattern; the effect of the fix was not observed in a live session)
- Calling `AddItemDistribute` on a runtime-generated item farther than 15000 cm from the origin turns the icon and so on into the default generic weapon (Epic's known issue FORT-1163708; matches the culling distance). It happened often on first load on an island where the spawn right after joining is 244 to 250 m away.
- Workaround: place the `item_component` near the owner's character (`PlaceInWorldAt`), then `AddItemDistribute`, and if it does not go in, take it out of the world with `RemoveFromParent`.
- Related: `icon_component` textures are not read when far, and not read regardless of distance for mid-game joins (Epic's known issue FORT-1133046).
- Wrap "move the item to the owner → `AddItemDistribute` → `RemoveFromParent` if it does not go in" into a single function (an entry point that grants near the owner) and route every path through it.

### 5. Inventory disappears on team change
- Changing teams can make custom items disappear from the inventory → section 5 of [TeamsAsIsolationZones](TeamsAsIsolationZones.md).

### 6. Do not give one field a different meaning (Partially verified (v43.10))
- When a consumable item's lifetime was made "stack count = remaining time units (for example 30 per second)", the prefab default was a large number but the `Count` set on another grant path stayed at a small value, so handing it over ran out almost immediately.
- When you change the unit, grep every path that hands out the item (every grant path) and align them. Do not give a field another meaning; use a dedicated field.

### 7. `Drop()` stacks nearby items of the same kind into one and they appear to have "disappeared" (Partially verified (v43.10))
- Dropping 5 diamonds with `Drop` made 4 disappear and the positions shifted. The nearby identical items had merged into one (stack 4).
- Stopping `Drop` and placing them in the scene instead (`AddEntities` + position) left all 5, visible, and they could be picked up with the standard pickup when stepped on.

## Anti-patterns
- Refusing removal with an error in `remove_item_query_event` to make an item "undroppable".
- Writing the cleanup of old-class items only on the new code side.
- Deleting and recreating the entire inventory on every zone entry/exit.
- Granting a runtime-generated item as is, far from the origin.
- Reusing the stack count for a meaning other than quantity (such as time).

## Related
- [ItemsInventoryAndClassSetup](ItemsInventoryAndClassSetup.md)
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)
- [TeamsAsIsolationZones](TeamsAsIsolationZones.md)
- [SaveDataOperations](SaveDataOperations.md)
