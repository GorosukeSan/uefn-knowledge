# UE6: Scene Graph — index

Scene Graph in the UE6 development branch (main). UEFN runs a different version, so it may behave differently; see [UEFN_Diff](UEFN_Diff.md).

## Start here
- [Overview](Overview.md) — Scene Graph in UE6: an overview of the EntityFramework plugin
- [ProjectSetup](ProjectSetup.md) — A minimal playable project with a Scene Graph component (UE6 source build)
- [UEFN_Diff](UEFN_Diff.md) — UE6 Scene Graph seen from UEFN: differences and cautions

## Basics
- [Entity](Entity.md) — Entity lifecycle, parenting and scene events (UE6)
- [Component](Component.md) — Component notification order, key types and ticking (UE6)
- [BuiltinComponents](BuiltinComponents.md) — Built-in components: what you can do and what you cannot use (UE6)
- [Prefab](Prefab.md) — Entity Prefabs and when Verse can construct them (UE6)
- [ActorBridge](ActorBridge.md) — Bridging AActor and Scene Graph: SimulationEntity, LevelEntity, ActorEntity (UE6)

## Execution and collision
- [Execution_Simulation](Execution_Simulation.md) — Execution order in a frame, tick subscriptions, Mass and replication (UE6)
- [Collision](Collision.md) — Scene Graph collision: overlap events, overlap and sweep queries, shape pitfalls (UE6)
- [Streaming_Registry](Streaming_Registry.md) — Finding entities (Find functions) and streaming (UE6)

## Editor
- [EditorSubsystem_MCP](EditorSubsystem_MCP.md) — Editing Scene Graph from MCP / Python: SceneGraphEditorSubsystem (UE6)
