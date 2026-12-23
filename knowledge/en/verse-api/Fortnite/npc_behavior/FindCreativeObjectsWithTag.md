# npc_behavior.FindCreativeObjectsWithTag

> Summary: Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on an `npc_behavior` that is not simulating.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
# Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on an `npc_behavior` that is not simulating.
(InNPCBehavior:npc_behavior).FindCreativeObjectsWithTag<native><public>(tag_type:castable_subtype(tag))<transacts>:generator(creative_object_interface)

@available {MinUploadedAtFNVersion := 3300}
@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}
# DEPRECATED - use corresponding extension methods that takes a tag type instead of a tag instance.
# Generates a `creative_object_interface` for every creative object that has been marked with the specified `Tag`. Will not find anything if called on an `npc_behavior` that is not simulating.
(InNPCBehavior:npc_behavior).FindCreativeObjectsWithTag<native><public>(Tag:tag)<transacts>:generator(creative_object_interface)
```

- Overloads: 2

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.FindCreativeObjectsWithTag(...)` on a value of `npc_behavior`
- `@available {MinUploadedAtFNVersion := 3300}` (usable in projects uploaded with v33.00 or later)
- `@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}`: deprecated

## Notes
- Finds nothing when called on a `npc_behavior` that is not simulating. The overload that takes a `tag` instance is deprecated; use the one that takes the tag type.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation/Tags }
using { /UnrealEngine.com/Temporary/Diagnostics }

patrol_point_tag := class(tag){}

findcreativeobjectswithtag_behavior := class(npc_behavior):
    OnBegin<override>()<suspends>:void =
        for (Point : FindCreativeObjectsWithTag(patrol_point_tag)):
            Print("巡回点を見つけた")
```
