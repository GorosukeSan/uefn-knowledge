# entity.FindDescendantEntitiesWithTag

> Summary: Collects the entities that have a given tag from the entity itself and its descendants. You can handle everything you marked without wiring an `@editable` reference to each one.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/SceneGraph }

trap_tag<public> := class(tag){}
# Also found when searching for trap_tag
spike_trap_tag<public> := class(trap_tag){}

# Goes on the parent of the traps. Call ClearTraps when the round ends
trap_group_component<public> := class<final_super>(component):
    # Returns how many were removed
    ClearTraps<public>():int =
        # If this entity has the tag too, keep it
        Traps := for (Trap : Entity.FindDescendantEntitiesWithTag(trap_tag), Trap <> Entity):
            Trap
        for (Trap : Traps):
            Trap.RemoveFromParent()
        Traps.Length
```

If the body changes parents or children, collect the result into an array first, as in the sample. That way the hierarchy does not change during the search.

## Behavior and notes
The entity you start from is included if it has the tag. The exception is a search from the simulation root: the digest says the root itself is not included.

Derived tags are found too. With `spike_trap_tag` derived from `trap_tag`, the same function finds either all traps or only the spikes. An untagged entity in between does not stop the search from going deeper.

An entity that was only created and tagged is not found. It appears once `AddEntities` puts it in the scene. A tag on a `player` is not found by a search from the root either (v44.10).

The order is unspecified, so for nearest-first or numbered order, sort the collected array yourself.

## Declaration
```verse
# Finds all descendant entities including `InEntity` that has any tags of type `tag_type`.
# When querying from the simulation entity, the simulation entity itself is not included in the results.
# The order of the returned entities is unspecified and subject to change.
(InEntity:entity).FindDescendantEntitiesWithTag<native><public>(tag_type:castable_subtype(tag))<transacts>:generator(entity)
```
