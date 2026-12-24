# touch_detector_component

> Summary: Component that lets an entity feel touch. It reports touch and release based on the collisions of its meshes.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
Use it to receive contact between objects through a filter. The events have the same shape as sight and hearing, so it suits NPCs and contraptions that handle several senses in one place.

Do not pick it just to know whether a player touched something. As of v44.00, player and NPC characters cannot be detected by touch.

## How to use it
The other side needs a [touch_emitter_component](../touch_emitter_component/README.md); this side needs this component and a mesh. With `Meshes` left empty, the `mesh_component` on its own entity is used. For something with many meshes, such as a vehicle, list them in `Meshes`.

Pass a receiver entity and a filter to `Subscribe`, and events that pass the filter arrive at the receiver's `OnReceive`. While nobody is subscribed, nothing is checked.

```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Subscribes to the touch_detector_component on the same entity and receives touch and release
touch_listener_component<public> := class<final_super>(component):

    var Subscription:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Detector := Entity.GetComponent[touch_detector_component]):
            set Subscription = option{Detector.Subscribe(Entity, AnyTouch)}

    OnEndSimulation<override>():void =
        if (Active := Subscription?):
            Active.Cancel()
        set Subscription = false
        (super:)OnEndSimulation()

    # Accepts everything. Write conditions here to narrow it down
    AnyTouch(Event:touch_detection_event)<decides><reads>:void = {}

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Touch := touch_detection_event[SceneEvent]):
            case (Touch.DetectionState):
                sense_detection_state.Active => Print("touched")
                sense_detection_state.Inactive => Print("released")
                _ => {}
        false
```
(type-checked, v44.10)

To see the contact point during the contact, ask the event's `Detector` with [GetCurrentTouchData](../touch_detector_handle/GetCurrentTouchData.md). Up to v43.12 that function was on this component.

## Behavior and notes
On v43.12, no event arrived when a character stood on a floor with a detector or was pushed against a wall. The same was true on v44.00 for a box moved through with keyframes, because things moved by keyframes do not raise collision events. Before using it for a moving gadget, check that your way of moving it produces notifications.

Events are delivered with `SendDown`, so they also reach the receiver's child entities. Returning true from `OnReceive` stops them there.

This component is experimental, so an island that uses it cannot be published.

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
| Field | Declaration | Description |
| --- | --- | --- |
| `Meshes` `@editable` | `var<private> Meshes<public>:[]mesh_component = external {}` | Meshes whose collisions are watched. If empty, the `mesh_component` on its own entity is used. |

## Functions
| Function | Description |
| --- | --- |
| [Subscribe](Subscribe.md) | Registers a receiver and a filter. `Cancel()` the returned value to stop. |
| [AddMeshComponents](AddMeshComponents.md) | Adds meshes to watch. Takes effect at once while subscribed. |
| [RemoveMeshComponents](RemoveMeshComponents.md) | Removes meshes from the watch list. Takes effect at once while subscribed. |
| [OnBeginSimulation](OnBeginSimulation.md) | Called at the start. |
| [OnSimulate](OnSimulate.md) | Runs while simulating. |
| [OnEndSimulation](OnEndSimulation.md) | Called at the end. |

## Related
- [touch_detection_event](../touch_detection_event/README.md)
- [touch_filter](../touch_filter/README.md)
- [touch_data](../touch_data/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
