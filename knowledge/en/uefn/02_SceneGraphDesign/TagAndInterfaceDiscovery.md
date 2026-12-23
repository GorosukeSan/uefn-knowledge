# Loosely coupled discovery with tags and interface casts

> Summary: For targets you cannot or do not want to hold a reference to, find them by Verse tag and operate on "only those with that capability" by casting to an `interface`. Adding a target takes only a tag or a component.
> Applies to: UEFN v43.00 | Confidence: Partially verified (the tag functions in step 4 are Verified in v43.00; step 6 is unverified; the rest follows the digest declarations)

## Problem / Background
- Things such as an NPC's behaviour (npc_behavior) cannot hold an editor reference.
- Writing "force-end every feature" or "switch everything on/off regardless of kind" with individual references means a code change every time a target is added.

## Solution

### 1. Add and remove tags at runtime
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/SceneGraph }

target_tag<public> := class(tag){}

# A marker component that makes the entity it is on a target of target_tag
target_marker_component<public> := class<final_super>(component):
    var TagKey:?tag_key = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set TagKey = option{Entity.AddTag(target_tag{})}

    OnEndSimulation<override>():void =
        if (Key := TagKey?, Entity.RemoveTag[Key]) {}
        (super:)OnEndSimulation()
```
(type-checked, v44.00)
- A marker component whose only job is to "make the entity it is on a target" can be built in the same form (it also works when added with AddComponents at runtime).
- The other side finds targets with `GetSimulationEntity[].FindDescendantEntitiesWithTag(tag)` and calls a public function. If the receiver is not running, the `<decides>` failure ignores it.
- `AddTag` returns a `tag_key`, which you remove with `RemoveTag[Key]`. Do not depend on the order of search results.

### 2. Operate on everything with a tag plus an interface cast
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/SceneGraph }

exit_tag<public> := class(tag){}

exitable<public> := interface:
    Exit<public>():void

# Among the descendants of this entity that carry exit_tag, find only the exitable components and call Exit
exit_all_component<public> := class<final_super>(component):
    ExitAll():void =
        for:
            Tagged : Entity.FindDescendantEntitiesWithTag(exit_tag)
            AnyComponent : Tagged.GetComponents()
            Target := exitable[AnyComponent]
        do:
            Target.Exit()

    # Example caller: end everything at once, one time, after some signal
    OnSimulate<override>()<suspends>:void =
        Sleep(5.0)
        ExitAll()
```
(type-checked, v44.00)
- Note: `AddTag` takes a tag instance (`target_tag{}`), but `FindDescendantEntitiesWithTag` takes the tag type itself (`exit_tag`). Passing an instance is a type error (declaration in the v44.00 digest).
- To add a target, just implement the interface and add the tag.

### 3. Switch anything on/off with the standard interface (enableable)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

enable_all_component<public> := class<final_super>(component):
    SetAll(On:logic):void =
        for (C : Entity.GetComponents(), T := enableable[C]):
            if (On?) then T.Enable() else T.Disable()

    # Example caller: disabled while running, always restored at the end
    OnSimulate<override>()<suspends>:void =
        defer:
            SetAll(true)
        SetAll(false)
        Sleep(5.0)
```
(type-checked, v44.00)
- Meshes, lights and interactables are handled by the same code (a failable filter in the for conditions).
- Use `defer: SetAll(true)` at the top of `OnSimulate` to restore state on removal or end.
- Up to v42, calling `Enable()` also played sounds and particles whose AutoPlay was off. The v43.00 release notes (breaking changes) state that this was fixed. Check that no code depends on the old behaviour.

### 4. Find devices by tag too
`FindCreativeObjectsWithTag(tag)` → cast to the device type → take the nearest one, and so on (step 3 of [EditableDesign](EditableDesign.md)).
- In v43, `creative_device` and `creative_object` also gained tag functions (`AddTag` / `ContainsTag` / `ContainsAnyTag` / `ContainsAllTags` / `RemoveTag` / `RemoveAllTags` / `RemoveAllTagsExcept`). A tag added from Verse is found by `FindCreativeObjectsWithTag` and is no longer found after `RemoveTag` (Verified (v43.00)). You can swap the role of a device or prop at runtime and pick it up with the same search. Whether this differs from tags added in the editor was not checked as of v43.00.

Giving tag classes a parent-child relation lets you search everything by the parent tag and a part by the child tag (for example, reset the whole stage by the parent, operate per section by the child). Whether a derived tag is found by a search for the base type is unverified (type-checked only).

```verse
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

stage_object<public> := class(tag){}
stage_door<public> := class(stage_object){}

stage_query_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        Sleep(0.0)
        var All:int = 0
        for (E : Entity.FindDescendantEntitiesWithTag(stage_object)):
            set All += 1
        var Doors:int = 0
        for (E : Entity.FindDescendantEntitiesWithTag(stage_door)):
            set Doors += 1
        Print("stage={All} door={Doors}")
```
(type-checked, v44.10)

### 5. Do not use tag_view
`tag_view` was deprecated in v43. Up to v42, `tag_view` / `GetTags` could be used. The replacement is `has_tags`.

### 6. The receiving component tags itself (unverified: only build and log design; runtime play was not confirmed)
- If you forget to add the tag in the editor, events such as input never arrive. The receiving component calls `Entity.AddTag(...)` at the top of `OnBeginSimulation` (in v43 an entity implements `has_tags`).
- So that the sender does not depend on the order of `OnBeginSimulation`, it "collects the tagged entities when the first event arrives and caches them". It removes duplicates between editor tags and self-registered tags, sends once, and discards the cache in `OnEndSimulation`. Check in the startup log that the "number of destinations" equals the number of receivers.
- As of v44.00 (checked in v43.12), MCP cannot write a tag (`tag_component`) to an entity. If the component calls `AddTag` on itself, no placement setting is needed (step 11 of [EditableDesign](EditableDesign.md)).

## Anti-patterns
- Not removing an added tag in OnEndSimulation.
- Listing the targets of a bulk operation in code.

## Related
- [EditableDesign](EditableDesign.md)
- [SubscriptionAndCancelables](SubscriptionAndCancelables.md)
- [GameLoopStepPattern](GameLoopStepPattern.md)
