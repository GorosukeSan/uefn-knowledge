# Perception API (Scene Graph sight, hearing and touch; experimental in v44.00)

> Summary: `/Verse.org/Perception` is built from an emitter component (the sensed side) and a detector component (the sensing side), filtered subscriptions, and a common `sense_detection_event`. Sight, hearing and touch are built in. In v44.00 the entity and component references in events became handle types (breaking). It is experimental, so islands using it cannot be published.
> Applies to: UEFN v44.00 | Confidence: Official docs (perception-with-scene-graph and the v43.10 / v44.00 release notes; not checked in a live session)

## Problem / Background
- Writing an NPC's seeing, hearing and touching with your own distance math means redoing it per sense. The Perception API gives every sense the same shape (emitter / detector / subscription / event), and custom senses follow it too.
- Added in v43.10 (experimental).
- For a hand-made implementation of the same scope see [CustomNpcPerception](CustomNpcPerception.md).

## Solution

### 1. Parts and flow
- **emitter**: the component being sensed (e.g. `sight_emitter_component`). **detector**: the sensing component. **receiver**: the entity subscribed to a detector. **represented entity**: the identity reported as detected (normally the emitter's own entity; it can point to another one, such as a held weapon reported as its wielder).
- "Subscribe to a detector with a filter, then events arrive when something is detected." A detector does nothing until subscribed. An emitter is registered when its entity enters the scene.
- Events are subclasses of `sense_detection_event` with `DetectedEntity` and `DetectionState`. `DetectionState` is **Active (started) / Inactive (ended) / Instant (one shot)**. `sense_detection_state` is an open enum, so a `case` needs a `_` branch.
- Three ways to use it: use the built-in senses / make a custom spatial sense (implement `spatial_sense_emitter` / `spatial_sense_detector` and register with `RegisterEmitter[]` / `RegisterDetector[]`) / write the whole sense yourself and `SendDown` to subscribers.

### 2. Sample: subscribe to sight and receive it
Put a `sight_emitter_component` on the entity to be seen. Below is the seeing side. The first argument of `Subscribe` is the receiving entity, the second is the filter (only events it succeeds on are delivered).

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Perception }
using { /Verse.org/Verse }

# Attached to the eye entity. Creates a sight_detector_component, subscribes, and receives the results itself
watcher_component<public> := class<final_super>(component):
    var Subscription:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Detector := sight_detector_component:
            Entity := Entity
            HalfAngle := 0.8
            Range := 2000.0
        Entity.AddComponents(array{Detector})
        set Subscription = option{Detector.Subscribe(Entity, AnySight)}

    OnEndSimulation<override>():void =
        if (S := Subscription?):
            S.Cancel()
        set Subscription = false
        (super:)OnEndSimulation()

    AnySight(Event:sight_detection_event)<decides><reads>:void = {}

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Sight := sight_detection_event[SceneEvent], Seen := Sight.DetectedEntity.GetEntity[]):
            case (Sight.DetectionState):
                sense_detection_state.Active => Print("seen")
                sense_detection_state.Inactive => Print("lost")
                _ => {}
        false
```
(type-checked, v44.10)

### 3. When detection happens
- **Two points never detect each other.** Detection happens when one side's point enters the other side's volume, so at least one side needs a mesh (hearing and custom spatial senses).
- Hearing and custom senses treat an entity without a `mesh_component` as a point and one with it as a volume. Touch needs a **colliding mesh** on both sides. Sight needs no mesh.

### 4. Sight (`sight_emitter_component` / `sight_detector_component`)
- **Active** when an emitter with a clear line of sight enters the cone defined by `Range` and `HalfAngle`; **Inactive** when it leaves or is blocked.
- `HalfAngle` (radians) and `Range` (cm) have **no default** and must be given when created in Verse. `HysteresisAngle`, `HysteresisRange` (margin before Active turns Inactive) and `NearClipRadius` (nothing is detected inside it) default to 0.
- The upper limit of `HalfAngle` changed from `pi/2` to `pi` in v44.00. Above `pi/2` the cone wraps behind the detector. Values used to be clamped to `pi/2`, so content with larger values now sees wider.

### 5. Hearing (`hearing_emitter_component` / `hearing_detector_component`)
- **Passive**: an emitter with `PassiveEmissionEnabled` true keeps being heard by overlapping detectors (Active on overlap, Inactive on separation). **Pulse**: `Emit(hearing_data)` sends one Instant to every detector overlapping at that moment, even when passive is false.
- Put the detector on an entity with a `mesh_component`; the mesh shape is the hearing range. An overlap-only collision preset is enough.
- `PassiveEmissionLoudness` has no default. `PassiveEmissionEnabled` cannot be edited in the editor and defaults to false; set it from Verse after creation for passive sound.

### 6. Touch (`touch_emitter_component` / `touch_detector_component`)
- **Active** when the detector's mesh touches an entity (or its child) with a `touch_emitter_component`; **Inactive** when the last contact separates. No Instant.
- With empty `Meshes` it uses the `mesh_component` of its own entity; list meshes in `Meshes` to watch several (vehicles, for example).
- **In v43.10 / v44.00, player and NPC characters do not raise Scene Graph collision events, so touch cannot detect them.** Entities moved by keyframes raise none either.
- For "collect a coin on touch", removing the coin produces an Inactive; write a branch that ignores it.

### 7. Rules for custom spatial senses
- An emitter calls `RegisterEmitter[]` in `OnBeginSimulation` and cancels the returned cancelable in `OnEndSimulation`. A detector calls `RegisterDetector[]` when its first subscriber arrives and cancels when the last leaves.
- Registration fails if already registered in that role, if the implementer is not a component, or if the game is not running (editor viewport). Keep the cancelable only on success and allow a retry.
- A detector declares `EmitterType` and senses every emitter of that type or its subtypes.
- **`OnSpatialChange` runs inside a transaction, so you cannot call `SendDown` there.** Only record, and deliver from the detector's `OnSimulate` loop.
- Always cancel the registration in `OnEndSimulation`, or there is nobody left to emit the Inactive that is owed.

### 8. Handles in v44.00 (breaking)
- `DetectedEntity` is an `entity_handle`; get the entity with `Event.DetectedEntity.GetEntity[]`.
- The event's `Emitter` is a `component_handle` and `Detector` is a handle such as `sight_detector_handle`. Get the component with `Event.Emitter.GetComponent[]`.
- Ask the event's `Detector` handle for data during detection (`Event.Detector.GetCurrentSightData[Event.Emitter]`; fails once detection has ended). Keep both handles to ask later.
- An emitter's `GetRepresentedEntity` returns an `entity_handle`; wrap with `MakeEntityHandle(Target)` when overriding.

## Anti-patterns
- Assuming an emitter and a detector without meshes detect each other.
- Using touch to detect players or NPCs (does not work in v44.00).
- Calling `SendDown` inside `OnSpatialChange`.
- Upgrading to v44.00 with v43.x code (using `DetectedEntity` directly as an entity, asking the detector component for current data).

## Related
- [CustomNpcPerception](CustomNpcPerception.md)
- [SceneEventRouting](SceneEventRouting.md)
