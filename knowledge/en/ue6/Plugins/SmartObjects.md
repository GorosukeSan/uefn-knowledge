# SmartObjects: define places that AI can claim and use

> Summary: SmartObjects give world objects usage positions (slots) that are searched, claimed, used and freed. The subsystem does not exist on clients, the default search box is empty, and a slot without a BehaviorDefinition cannot become occupied.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

## What it does
You put **slots** on a bench or a watchtower, and AI (or players) claim and use them. How to use it is not held by the SmartObject itself but by the **BehaviorDefinition** attached to the slot.

| Plugin | Role | Status |
|---|---|---|
| SmartObjects | Core | No Experimental or Beta mark |
| GameplayBehaviors | Fire-and-forget behaviours | Beta |
| GameplayBehaviorSmartObjects | Runs a GameplayBehavior on a slot | Experimental |
| GameplayInteractions | Runs a StateTree on a slot | Experimental |

There are also tasks for Mass ([Mass](Mass.md)). There is no dedicated MCP toolset.

## How to use it
### Make an AI sit
1. Enable SmartObjects and GameplayBehaviorSmartObjects.
2. Create a SmartObject Definition, add slots and align position and rotation with the seat. Use an Entrance annotation for where to stand.
3. Add a GameplayBehavior behaviour definition with a sit montage, and set `ActivityTags`.
4. Add a `SmartObjectComponent` to the actor and assign the definition.
5. On the AI side: search, `MarkSlotAsClaimed`, then `Move To And Use Smart Object With Gameplay Behavior`.

To write it as a state tree, enable GameplayInteractions, make a [StateTree](StateTree.md) with the "Gameplay Interactions" schema and assign it in the definition.

### Claiming from Python
Run it against the server world in PIE.

```python
import unreal

world = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
subsystem = unreal.get_world_subsystem(world, unreal.SmartObjectSubsystem)

request = unreal.SmartObjectRequest()
# The default QueryBox has zero size, so always widen it
request.set_editor_property("query_box", unreal.Box(
    unreal.Vector(-1000, -1000, -1000), unreal.Vector(1000, 1000, 1000)))

results = subsystem.find_smart_objects_bp(request)  # None when nothing is found
for result in results or []:
    print(result)
```
(Unverified as a script; the function names are `Checked in the editor`.)

- The Blueprint function library is `unreal.SmartObjectLibrary` in Python.
- Claim with `mark_smart_object_slot_as_claimed`. **Always keep the returned claim handle and call `mark_smart_object_slot_as_free` when done.**
- Write definition slots with `import_text`, not `set_editor_property`.

### Disabling temporarily
| Scope | How |
|---|---|
| Whole object | `SetEnabledForReason(Handle, reason tag, false)`. Unusable until every reason is enabled again |
| Slot | `SetSlotEnabled` |
| Conditional | Slot RuntimeTags with preconditions (World Conditions) |

### Finding distant ones under World Partition
Set the component's `bCanBePartOfCollection` (false by default) to true, place a `SmartObjectPersistentCollection` somewhere always loaded and run the collection builder. Claim state survives actor unloading.

## How it works
A slot goes `Free` to `Claimed` to `Occupied`. Claims have priorities, and **a higher priority claim takes a slot claimed at lower priority** (`Checked in the editor`). The loser does not know unless it registered an invalidation callback.

By default, claimed and disabled slots are left out of search results. Filters include user tags, a query on ActivityTags and BehaviorDefinition class. The single-result search does not necessarily return the lowest-numbered slot.

## Pitfalls
- **There is no subsystem on clients** (`Checked in the editor`). Decide on the server and replicate the result.
- **Without widening `QueryBox` you get nothing.**
- **A slot without a BehaviorDefinition can be claimed but not occupied.**
- The default tag merging policy is Override: once a slot has any tag, the definition's tags are ignored. Use Combine for both. Changing the project setting does not change existing assets.
- `CanBeClaimed` does not evaluate preconditions.
- Validation filters use CDO values. Make a subclass to configure them.
- Objects whose definition fails validation are silently not registered. Check the `LogSmartObject` log.
- With `ai.smartobject.DisableRuntime` on, nothing is registered.
- The early names (Claim / Use / Release) are now `MarkSlotAsClaimed` / `MarkSlotAsOccupied` / `MarkSlotAsFree`.

## Related
- [StateTree](StateTree.md)
- [Mass](Mass.md)
- [WorldPartition](WorldPartition.md)
