# Finding entities (Find functions) and streaming (UE6)

> Summary: FindDescendantEntities includes the starting entity and has no defined order. Ancestor searches go up to and include the simulation_entity. Streaming is enabled only for a level_entity with a streaming_component, and streamed entities go through the normal lifecycle.
> Applies to: UE6 development branch (main, 2026-11)

## What it does

Two systems: searching the tree for entities and components (EntityRegistry), and loading a level's entities cell by cell (EntityStreaming).

## How to use it

| Function | Includes itself | Notes |
|---|---|---|
| `FindDescendantEntities(type)` | Yes | |
| `FindDescendantEntitiesWithComponent(type)` | Yes | |
| `FindDescendantComponents(type)` | Includes its own | |
| `FindAncestorEntities(type)` | No | |
| `FindAncestorEntitiesWithComponent(type)` | No | |
| `FindAncestorComponents(type)` | No | |
| `FindDescendantEntitiesWithTag(tag)` | Yes | Search by tag. When started from the simulation_entity, the result does not include it |

All return something you can iterate, and **order is not guaranteed**. Count descendants excluding yourself:

```verse
using { /Verse.org/Verse }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

child_counter_component<public> := class<final_super>(component):
    CountChildren()<transacts>:int =
        var Count:int = 0
        for (Found : Entity.FindDescendantEntities(entity), Found <> Entity):
            set Count += 1
        Count

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("descendants: {CountChildren()}")
```

## How it works

### Search

- On the server, a per-type index is built for each simulation_entity, speeding up searches and `SendDown`.
- Clients get no index, so they walk the whole tree.
- If the starting entity is already destroyed, the result is empty.
- Ancestor searches walk up the parents to the simulation_entity, include it, and go no higher.

### Streaming

- Enabled only when there is a `streaming_component` under that level's level_entity. The console variable `Entity.Streaming.Enable` is on by default.
- `streaming_component` is experimental and epic_internal, so user Verse cannot use it.
- Its settings are the loading policy (Spatial / NonSpatial / Persistent), how children are handled (Atomic / Discrete) and a distance in metres.
- At cook time a dedicated compiler packs entities into cells, and the world is split into cell packages.
- At run time a cell goes Unloaded → Loading → Loaded → initialization → Initialized, adding entities a few at a time within a time budget.
- Streamed entities follow the same path as `AddEntities`: Initialize → AddedToScene → BeginSimulation.

## Pitfalls

- Do not assume the first result is the nearest or the first added.
- Descendant search results include the starting entity.
- Cells are added within a time budget, so loading may spread over several frames. Do not assume everything is present at start.

## Related

- [Entity](Entity.md)
- [uefn: TagAndInterfaceDiscovery](../../uefn/02_SceneGraphDesign/TagAndInterfaceDiscovery.md)
