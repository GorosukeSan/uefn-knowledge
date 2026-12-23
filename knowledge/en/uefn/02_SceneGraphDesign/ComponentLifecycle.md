# Component lifecycle (OnBeginSimulation / OnSimulate / OnReceive / OnEndSimulation)

> Summary: Do immediate setup and subscriptions in OnBeginSimulation, waits and loops in OnSimulate, and cleanup in a defer at the top of OnSimulate and in OnEndSimulation (the defer runs first). Components added together line up at "phase boundaries", but order within the same phase is not guaranteed, so create ordering with a `Sleep(0.0)` at the top of OnSimulate or by awaiting a "ready" event.
> Applies to: UEFN v44.00 | Confidence: Official docs (statements in the digest; the editor checks in sections 2 and 3 are noted where they appear)

## Problem / Background
- Between Scene Graph components, **which one is called first within the same phase** is not guaranteed. A dependency (such as player management) may not be ready yet.
- `OnReceive` is not suspends, so you cannot wait inside it.
- `OnSimulate` is cancelled when the component is removed or the session ends, and **may run again when the parent changes (an item entering an inventory, for example)**. Putting an item that was not in the scene into an inventory started it twice (verified, v44.10).

## Solution

### 0. Order and guarantees of the public hooks
The order is `OnAddedToScene` → `OnBeginSimulation` → `OnSimulate<suspends>` → `OnEndSimulation` → `OnRemovingFromScene`.
- **The OnSimulate task is cancelled before OnEndSimulation.** That is, the `defer` at the top of OnSimulate runs first and OnEndSimulation after. If you clean up in both, remember "the defer runs first".
- OnEndSimulation is called only for components that completed OnBeginSimulation, and OnRemovingFromScene only for components that completed OnAddedToScene (only the reverse hooks of the phases passed are called).
- After OnAddedToScene has finished, it is fine to query components in the scene (from the digest).
- The order above, "OnSimulate is cancelled before OnEndSimulation", and "only the reverse hooks of the phases passed are called" are written in the comments on `component` in the digest.

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

shutdown_order_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        defer:
            Print("1: defer")   # runs first at the end
        Sleep(Inf)

    OnEndSimulation<override>():void =
        Print("2: end")         # then this
        (super:)OnEndSimulation()
```
(type-checked, v44.00)

### 1. Responsibility of each hook
| Hook | What to do |
|---|---|
| `OnBeginSimulation` | `(super:)OnBeginSimulation()` first. Synchronous work such as subscriptions, material setup, tagging, and entity creation. Also create external resources (things that run in the background) here |
| `OnSimulate<suspends>` | Waits and loops. Use the `defer:` at the top as the cleanup hook |
| `OnReceive` | Only condition checks and `event.Signal()`. The return value is `false` in principle |
| `OnEndSimulation` | Do `Cancel()` / `RemoveFromParent()` / `RemoveTag`, then `(super:)OnEndSimulation()` last. Also release external resources created in OnBeginSimulation here |

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

initial_state_event<public> := class(scene_event){}

join_event<public> := class<castable>(scene_event):
    Agent<public>:agent

session_component<public> := class<final_super>(component):
    var Cancelables:[]cancelable = array{}
    var Busy:logic = false
    JoinEvent:event(agent) = event(agent){}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Cancelables += array{Mesh.EntityEnteredEvent.Subscribe(OnEntered)}

    OnSimulate<override>()<suspends>:void =
        defer:
            RestoreInitialState()   # always runs on removal / end
        Sleep(0.0)                  # wait for components on the same entity / descendants to be ready
        Entity.SendDown(initial_state_event{})
        loop:
            Agent := JoinEvent.Await()
            RunSession(Agent)

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Request := join_event[SceneEvent], not Busy?):
            JoinEvent.Signal(Request.Agent)
        false

    OnEndSimulation<override>():void =
        for (C : Cancelables):
            C.Cancel()
        set Cancelables = array{}
        (super:)OnEndSimulation()

    OnEntered(Other:entity):void =
        Print("overlapped")

    RestoreInitialState():void =
        Print("restore the initial state")

    RunSession(Agent:agent)<suspends>:void =
        Print("session started")
```
(type-checked, v44.00)

### 2. Wait one frame before sending initial state to descendants or starting to move
Do `Sleep(0.0)` at the start of `OnSimulate`, then begin SendDown / movement. If you send before components such as the visuals on the same entity are in place, you miss the first notification.

- **Do not move an entity created at runtime (such as a prefab) with `SetGlobalTransform` inside `OnBeginSimulation`** (Verified (v43.00)). When a body created per person from a prefab was moved to the owner's position (far away) in the root component's `OnBeginSimulation`, the child entity (the visual mesh) stayed where it was created and followed all later movement while keeping that offset (so the visuals could not be seen). When the move was done after the `Sleep(0.0)` in `OnSimulate` (one frame later), the children followed correctly.
- A child's `GetGlobalTransform` returns the old value in the same frame the parent was moved (the new value 0.5 seconds later). To check a child's position right after moving, wait at least one frame.

### 3. How phases line up for components added together
- Everything put into a single `AddComponents` / `AddEntities` **advances in step, phase by phase** (everyone's initialization → everyone's OnAddedToScene → everyone's OnBeginSimulation). Inside C1's OnBeginSimulation, C2 has completed at least OnAddedToScene (the comment on `AddComponents` in the digest states the same three steps).
- What is not guaranteed is "the call order within the same phase".
- A component you obtain with `GetComponent[T]` inside a hook **has not necessarily advanced to the same phase**. With the asking component placed first in the same `AddComponents` array, the counterpart obtained with GetComponent inside OnBeginSimulation failed `IsSimulating[]` (not yet started). With the counterpart placed first, it had started (Verified (v43.00)).
  - This differs from the comment on `GetComponent` in the digest ("if called during the AddedToScene / BeginSimulation phase, it advances the counterpart to the same phase before returning"). Treat the editor behavior as correct.
  - Because the result changes with array order, do not depend on the order. From a sibling component obtained inside a hook, read at most configuration values, and do anything that assumes the counterpart's subscriptions and initialization are done after the `Sleep(0.0)` in OnSimulate.

### 4. Waiting for a dependency's initialization: await a "ready" event rather than a fixed Sleep
- Where per-player data can only be looked up after a dependent Manager is initialized, it is common to create the order with a `Sleep(0.1)` (practical, but timing-dependent).
- More robust is to await a "player ready" event that the dependency publishes. Use this for new implementations.
- When there are several dependencies, put in one aggregator that registers each dependency's completion event, awaits all of them, and signals Ready when the counter reaches 0. So that a later Await does not miss it, hold Ready together with a var that says whether it has happened. Unverified.

### 5. What to do when OnEndSimulation is not called (Disputed)
- One implementation treats OnEndSimulation as a fallback because "UEFN may not call it", and also cleans up through another path such as round end.
- Another implementation consistently uses OnEndSimulation and the defer in OnSimulate as its main cleanup and has had no problems.
- According to the comment on `OnEndSimulation` in the digest, OnEndSimulation is called **only for components that completed OnBeginSimulation**. The conditions that end the simulation are "experience reset" and "the parent entity is removed from the scene". The "not called" records may have been components that never reached Begin, but this has not been checked. Whether it is always called at the end of a UEFN session is not settled.
- For now, clean up "round-lifetime things at round end, and simulation-lifetime things in both OnEndSimulation and the defer" (make it idempotent). For components that can be removed before Begin, also put the cleanup on the OnRemovingFromScene side.

### 6. Do not move a component away from the entity it was created for
- Moving a component to another entity is stated as unsupported in v44.00 (digest (v44.00)); in v44.00 it only produces an error log, and the v44.00 release notes announce that it will be prohibited in a future version ([OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md), item 6). Do not move a component away from the entity it was created for. Up to v43.12 there was no documented restriction on moving a component between entities.
- Reparenting an entity (`AddEntities` to a different parent) is a separate matter.

### 7. What may be fetched at initialization, the lifetime of spawned tasks, and stale references after a rebuild
- In `OnBeginSimulation` / `OnSimulate`, fetch only your own entity and its descendants; fetch anything else after start. A loop spawned from `OnBeginSimulation` keeps running after the component ends and hits "not valid (pending kill)", so run it in `OnSimulate`. For references that go stale on rebuild and for periodic watching, see [InitializationAndSelfHealing](InitializationAndSelfHealing.md).
- A task that later touches a list of already-removed components should be stopped with an `IsInScene` check and an end flag ([InitializationAndSelfHealing](InitializationAndSelfHealing.md), item 4). v44.00 also added an entity version, `(entity).IsInScene[]` (`@available{4400}`; digest (v44.00)). A task that keeps a reference to an entity can use it to check whether the entity, or an ancestor along with it, has left the scene. Up to v43.12 this was checked with the component's `IsInScene`.

### 8. Remember initial values only once, in case of a re-run
Do not let a re-run overwrite values remembered at the top of `OnSimulate` (such as the home position).

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

home_component<public> := class<final_super>(component):
    var HomeTransform:?transform = false

    OnSimulate<override>()<suspends>:void =
        # On a second OnSimulate, do not overwrite the remembered value
        if (not HomeTransform?):
            set HomeTransform = option{Entity.GetGlobalTransform()}
        Sleep(Inf)

    # Caller: whatever resets the stage, such as round-start handling
    ReturnHome<public>():void =
        if (Home := HomeTransform?):
            Entity.SetGlobalTransform(Home)
```
(type-checked, v44.10)

### 9. Notes from the official documentation (official docs; not observed in the editor)
- Component logic runs both in the editor (while editing) and during play. To run something only from game start, spawn a prefab from a Verse device's `OnBegin()`.
- When per-frame work must be ordered against physics, use the tick events (`TickEvents.PrePhysics` / `PostPhysics`): fix transforms before physics, read positions after it. Otherwise handle time with `Sleep` and the like.
- A component that depends on another component should in principle be on the same entity.
- The v43.00 release notes announce a fix for `FindEntitiesWithComponent` / `FindDescendantComponents` / `FindComponents` sometimes not returning components added or removed inside lifetime functions. On older versions, search again at the next hook or frame.

## Anti-patterns
- Trying to Sleep / Await inside OnReceive (not possible).
- Assuming in OnBeginSimulation that a dependency component is already initialized (confirmed in v43.00 that a counterpart in the same batch can be returned before it has started).
- Assuming "the defer has not run yet" inside OnEndSimulation (the defer runs first).
- Forgetting the `(super:)` call.

## Related
- [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)
- [InitializationAndSelfHealing](InitializationAndSelfHealing.md)
- [RuntimeEntityConstruction](RuntimeEntityConstruction.md)
