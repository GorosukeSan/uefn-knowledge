# touch_detector_component

> Summary: Marks an entity as something that perceives touch. Sources collision events from its Meshes. The detector defers subscribing to those mesh events until it has at least one subscriber, and tears the subscriptions down when the last subscriber cancels.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Perception`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Marks an entity as something that perceives touch. Sources collision events from its Meshes. The detector defers subscribing to those mesh events until it has at least one subscriber, and tears the subscriptions down when the last subscriber cancels.
touch_detector_component<public> := class<final_super>(component):
    @editable
    # Mesh components whose collision events feed this detector. Multiple meshes suit entities like vehicles with many collision-participating meshes but one touch listener. Left empty, the detector uses a mesh_component on its own entity at simulation start.
    var<private> Meshes<public>:[]mesh_component = external {}

    OnBeginSimulation<override>():void = external {}

    OnSimulate<override>()<suspends>:void = external {}

    OnEndSimulation<override>():void = external {}

    # Subscribe Receiver to touch events from this detector. Filter runs against each event; deciding delivers to Receiver.OnReceive (via SendDown). Cancel the returned cancelable to unsubscribe. On the first subscriber the detector wires up its mesh collision listeners.
    Subscribe<public>(Receiver:entity, Filter:touch_filter)<transacts>:cancelable = external {}

    # Add mesh components to the detector's collision-event sources. If the detector currently has active subscribers, the collision listeners are re-wired immediately to include the new meshes.
    AddMeshComponents<public>(NewMeshes:[]mesh_component)<transacts>:void = external {}

    # Remove mesh components from the detector's collision-event sources. If the detector currently has active subscribers, the collision listeners are re-wired to drop the removed meshes.
    RemoveMeshComponents<public>(TargetMeshes:[]mesh_component)<transacts>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Meshes` `@editable` | `var<private> Meshes<public>:[]mesh_component = external {}` | Mesh components whose collision events feed this detector. Multiple meshes suit entities like vehicles with many collision-participating meshes but one touch li |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [OnSimulate](OnSimulate.md) |  |
| [OnEndSimulation](OnEndSimulation.md) |  |
| [Subscribe](Subscribe.md) | Subscribe Receiver to touch events from this detector. Filter runs against each event; deciding delivers to Receiver.OnR |
| [AddMeshComponents](AddMeshComponents.md) | Add mesh components to the detector's collision-event sources. If the detector currently has active subscribers, the col |
| [RemoveMeshComponents](RemoveMeshComponents.md) | Remove mesh components from the detector's collision-event sources. If the detector currently has active subscribers, th |

## Declaration
```verse
# /Verse.org/Perception
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Marks an entity as something that perceives touch. Sources collision events from its Meshes. The detector defers subscribing to those
# mesh events until it has at least one subscriber, and tears the subscriptions down when the last subscriber cancels.
touch_detector_component<public> := class<final_super>(component):
    @editable
    var<private> Meshes<public>:[]mesh_component = external {}
    OnBeginSimulation<override>():void = external {}
    OnSimulate<override>()<suspends>:void = external {}
    OnEndSimulation<override>():void = external {}
    Subscribe<public>(Receiver:entity, Filter:touch_filter)<transacts>:cancelable = external {}
    AddMeshComponents<public>(NewMeshes:[]mesh_component)<transacts>:void = external {}
    RemoveMeshComponents<public>(TargetMeshes:[]mesh_component)<transacts>:void = external {}
    GetCurrentTouchData<public>(Emitter:touch_emitter_component)<transacts><decides>:touch_data = external {}
```

## Functions
| Function | Content |
|---|---|
| [Subscribe](Subscribe.md) | Registers the receiving entity and a filter. Events arrive at the receiver's `OnReceive` with `SendDown` |
| [AddMeshComponents](AddMeshComponents.md) | Adds a mesh to be a source of collision |
| [RemoveMeshComponents](RemoveMeshComponents.md) | Removes a mesh from the collision source |
| [GetCurrentTouchData](GetCurrentTouchData.md) | The latest `touch_data` of the emitter currently touching |

## Behavior in the editor (v43.12)
| Case | Setup | Result |
|---|---|---|
| Character | A detector and receiver on a floor (a cube scaled to 4×0.2×4). `AddComponents` an emitter on the character's entity (`IsInScene` succeeds). `TeleportTo` the character onto the floor → wait 3 seconds → lower it | 0 events. `GetCurrentTouchData` while standing there also fails |
| — | A detector on a wall (6×6×0.5) standing on the ground. The character is placed in front of the wall and pushed with `SetLinearVelocity` | 0 events. The character's `SetLinearVelocity` had no effect (velocity stayed 0) |
- It needs a physics collision event, so it most likely does not occur with character movement (not a physics simulation) or with position changes written in Verse. Unverified (not tried with objects moving by physics. As of v44.00, no public API has been found to make a Scene Graph mesh of v43.10 run a physics simulation from Verse).
- It compiles: `Subscribe(Entity, function)`, a cast to `touch_detection_event[SceneEvent]`, and receiving it in a component's `OnReceive<override>`.

## Notes
- `@experimental`. Not usable on a published island.
- The receiver is an entity. The event reaches `OnReceive` of that entity's components (`SendDown`, so it is also passed on to children). Cast to `touch_detection_event[E]` in the receiving component to read it.

## Related
- [touch_emitter_component](../touch_emitter_component/README.md) / [touch_detection_event](../touch_detection_event/README.md) / [touch_data](../touch_data/README.md) / [touch_filter](../touch_filter/README.md)
- [collision_hit](../collision_hit/README.md) / `MeshPartHandle`
