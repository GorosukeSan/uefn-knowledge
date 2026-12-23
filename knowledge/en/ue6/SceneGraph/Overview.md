# Scene Graph in UE6: an overview of the EntityFramework plugin

> Summary: In the UE6 development branch, Scene Graph lives in the EntityFramework plugin, split into modules for entities and components, built-in components, the actor bridge, streaming, queries and editor APIs. How to enable it and in what order to read these pages.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

## What it does

Scene Graph arranges `entity` containers in a tree and attaches `component` features to them. The types with the same names as UEFN's `/Verse.org/SceneGraph` are provided in UE6 by the engine plugin `EntityFramework`.

## How to use it

- The plugin is **Beta** and **disabled by default**. Enable it in the `.uproject`. See [ProjectSetup](ProjectSetup.md).
- This plugin owns the public Verse API.
- It depends on VerseEngine, VerseSimulation, VerseTags, VerseSpatialMath, MassGameplay, Niagara and others.

## How it works

| Module | Role |
|---|---|
| Execution | Execution phases and the basis for ticking |
| Entity | `entity`, `component`, `transform_component`, tags, prefabs, replication, Mass integration |
| EntitySimulation | Verse `agent` / `player` |
| Component | Built-in components (mesh, light, collision, sound, keyframed movement, ...) |
| ActorEntity | Bridge to AActor |
| EntityLevel | Per-level entity container |
| EntityStreaming | Cell-based streaming |
| EntityRegistry | Descendant and ancestor queries |
| EntityModifiers | Modifiers such as easing |
| EntityEditor / EntityPrefabEditor | Editor APIs and the prefab editor |

Three things worth knowing first:

- The `component` base class and `transform_component` are in the Entity module, not in the Component module. The Component module is the collection of built-in components.
- Under v44.00 and later conditions, `entity` itself implements `origin`.
- Much of the entity API consists of extension methods declared in separate files per feature (`GetGlobalTransform`, `FindDescendantEntities`, `FindOverlapHits`, ...).

## Related

Suggested reading order:

1. [Entity](Entity.md): lifecycle, parenting, scene events
2. [Component](Component.md): notification order, key types, ticking
3. [BuiltinComponents](BuiltinComponents.md): built-in components
4. [ActorBridge](ActorBridge.md): bridge to AActor
5. [Prefab](Prefab.md)
6. [Execution_Simulation](Execution_Simulation.md): execution order, Mass, replication
7. [Streaming_Registry](Streaming_Registry.md)
8. [EditorSubsystem_MCP](EditorSubsystem_MCP.md): editing from MCP / Python
9. [UEFN_Diff](UEFN_Diff.md): differences from UEFN
10. [Collision](Collision.md)
11. [ProjectSetup](ProjectSetup.md): a minimal playable project
