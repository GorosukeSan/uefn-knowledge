# Entity lifecycle, parenting and scene events (UE6)

> Summary: An entity moves through fixed states from Initialize to Uninitialize. AddEntities / AddComponents called during the lifecycle are queued. A failed AddEntities only logs. Consuming SendUp / SendDown stops at the level of "do not go to the next entity".
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

## What it does

`entity` is a node of Scene Graph. It holds two things, an array of components and an array of child entities, and these two are what get saved. The root of the tree is a `simulation_entity`, with one `level_entity` per level under it ([ActorBridge](ActorBridge.md)).

## How to use it

| Function | What it does | Notes |
|---|---|---|
| `GetParent[]` | Returns the parent | Fails above the simulation_entity |
| `AddEntities` | Adds children | On failure only a log is written; the caller cannot tell |
| `RemoveFromParent` | Detaches from the parent | Descendants also get the end notifications |
| `GetEntities` | Returns direct children only | Use `FindDescendantEntities` for deeper ones |
| `GetComponent[type]` | Returns a component | Reflects pending additions and removals |
| `AddComponents` | Adds components | One per key type ([Component](Component.md)) |
| `SendUp` / `SendDown` | Sends a scene event | See "How it works" |
| `AddTag` etc. | Manages tags | The removal functions are failable |

This adds a child and checks on the caller's side that it was added (Unverified):

```verse
using { /Verse.org/Verse }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

spawner_component<public> := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Child := entity{}
        Entity.AddEntities(array{Child})
        # AddEntities does not report failure, so check that a parent was set
        if (Child.GetParent[]):
            Print("child added")
```

When called inside a lifecycle notification the addition may be queued, so an immediate check may not behave as expected (Unverified).

## How it works

### State order

```
Created → Initializing → Initialized → AddingToScene → AddedToScene
 → BeginningSimulation → BeganSimulation → EndingSimulation → EndedSimulation
 → RemovingFromScene → RemovedFromScene → Uninitializing → Uninitialized
```

| Phase | Propagation order |
|---|---|
| Adding to the scene, beginning simulation | Own components → children (top down) |
| Ending simulation, removing from the scene | Children → own components (bottom up) |

- At initialization, invalid components, a second component of the same key type and duplicate references are removed.
- Old instances replaced by a Verse recompile do not receive the end notifications.

### Reentrancy

Additions and removals requested while a notification is being processed are queued rather than executed at once. `GetComponent` includes pending operations, so a component added inside `OnAddedToScene` can be retrieved right away.

### Parenting restrictions

- Self-parenting and cycles are rejected.
- `agent` has a parenting restriction: a restricted agent can change parent only on the server, when entering directly under a simulation_entity from outside the scene.

### Scene events

- `SendUp` walks self → parent → ... and calls `OnReceive` on each entity's components. `SendDown` walks children in order, depth first.
- Even if one component consumes the event (returns true), **the remaining components on the same entity are still called**. Propagation stops before the next entity.
- When the event enters another `simulation_entity`, that side decides what happens next.
- If the starting point is not in the scene, nothing is delivered and the result is false.

## Pitfalls

- `AddEntities` / `RemoveFromParent` return nothing, so failures are not visible.
- Assuming a consumed event never reaches other components leads to double handling on the same entity.
- `GetEntities` returns direct children only.

## Related

- [Component](Component.md)
- [Streaming_Registry](Streaming_Registry.md)
- [uefn: ComponentLifecycle](../../uefn/02_SceneGraphDesign/ComponentLifecycle.md)
