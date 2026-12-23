# Bridging AActor and Scene Graph: SimulationEntity, LevelEntity, ActorEntity (UE6)

> Summary: An entity is not an AActor; an actor hosts the root of the entity tree. A level_entity per level sits under the simulation_entity. Adding an ActorEntity component to an actor creates a matching entity, and transforms sync both ways.
> Applies to: UE6 development branch (main, 2026-11)

## What it does

This layer lets ordinary Unreal actors and Scene Graph entities coexist in one world.

```
UWorld
 ├─ Actor hosting the simulation_entity (root)
 │     ├─ level_entity (one per level) → placed entities
 │     └─ Entities created by actor interop
 └─ Ordinary actors
```

## How to use it

- From Verse, `Entity.GetSimulationEntity[]` returns your root. It fails if the entity is not in the scene.
- To handle an existing actor from the entity side, set up interop with `ActorEntityComponent`. Actors with no interop rule, or a rule that says no, are skipped.
- From C++, find the entity for an actor with `UActorEntitySubsystem::FindEntityForActor`. A game can also register its own bridges.

Count everything under the root:

```verse
using { /Verse.org/Verse }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

census_component<public> := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Root := Entity.GetSimulationEntity[]):
            var Count:int = 0
            for (Found : Root.FindDescendantEntities(entity)):
                set Count += 1
            Print("entities: {Count}")
```

## How it works

### Mapping to actor events

| Actor side | Entity side |
|---|---|
| Before component registration | Initialize, add to scene |
| BeginPlay | BeginSimulation |
| EndPlay | EndSimulation |
| Component unregistration | Remove from scene, Uninitialize |

- One world may have several simulation_entities (sub-simulations).
- Adding the level_entity may be deferred.

### Bridges (actor side → entity component)

| Actor side | Becomes |
|---|---|
| Every actor | Transform, tags |
| Static Mesh component | Mesh |
| Audio component | Sound |
| Particle component | Particle |
| Pawn | Possession (server only) |
| Landscape collision | Landscape |

Physics of general primitive components is not bridged (disabled in this version of the source).

### Transform sync

- Actor → entity: actor movement is applied to the entity immediately.
- Entity → actor: applied in the pre-physics phase after transform computation finishes (server).
- For a Pawn you can choose the capsule centre or the ground as the origin.

## Pitfalls

- `GetParent[]` always fails on the simulation_entity (the console variable `entity.fortnite.BlockSimulationEntityParentGetter` is on by default).
- Entity movement reaches the actor only in the pre-physics phase. Right after moving an entity, read the position from the entity, not the actor.
- Client-side interop depends on settings and replication; the entity does not exist until the server sends it.

## Related

- [Entity](Entity.md)
- [Execution_Simulation](Execution_Simulation.md)
- [Streaming_Registry](Streaming_Registry.md)
