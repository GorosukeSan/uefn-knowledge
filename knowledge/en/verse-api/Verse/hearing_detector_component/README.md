# hearing_detector_component

> Summary: Component that lets an entity hear. It reports what was heard as events that pass your filter.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
Use it to react to sound, such as an NPC that notices footsteps or explosions. Add a [hearing_emitter_component](../hearing_emitter_component/README.md) to whatever should be heard.

Choose hearing when something should be noticed through a wall, and [sight_detector_component](../sight_detector_component/README.md) when it should count only while visible. Hearing is decided by overlapping meshes alone.

## How to use it
Put it on an entity with a mesh. The shape of that mesh is the hearing range. An overlap-only collision setting is enough.

Pass a receiver entity and a filter to `Subscribe`. Check the loudness in the filter to ignore quiet sounds. Read the event in the receiver's `OnReceive` by casting it with `hearing_detection_event[SceneEvent]`.

To read the value again while it is heard, ask the event's `Detector` with [GetCurrentHearingData](../hearing_detector_handle/GetCurrentHearingData.md). Up to v43.12 that function was on this component.

## Behavior and notes
Two points never detect each other. Put a mesh on at least one of the listening and the heard side.

According to the digest, a lasting sound is found when `PassiveEmissionEnabled` on the emitter is `true`, so set it to `true` from Verse. On v44.00, an emitter left at the initial `false` inside the detection box produced no `Subscribe` event. One-shot sounds from `Emit` arrived even while it was `false`.

Override `OnSpatialChange` in a subclass to receive overlap changes directly. In v44.00 it was called with `Active` repeatedly while overlapping, and once with `Inactive` on separating. To react only the first time, remember which emitter you have seen.

This component is experimental, so an island that uses it cannot be published.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Marks an entity as something that can hear.
hearing_detector_component<native><public> := class<final_super>(component, spatial_sense_detector):
    # The emitter type this detector pairs with.
    EmitterType<override>:castable_subtype(spatial_sense_emitter) = external {}

    OnSimulate<override>()<suspends>:void = external {}

    OnEndSimulation<override>():void = external {}

    OnBeginSimulation<override>():void = external {}

    # Subscribes Receiver to hearing events.
    # When a `hearing_detection_event` from this detector passes Filter, it is sent down to Receiver.
    # Cancel the returned cancelable to unsubscribe.
    Subscribe<public>(Receiver:entity, Filter:hearing_filter)<transacts>:cancelable = external {}

    OnSpatialChange<override>(Emitter:spatial_sense_emitter, State:sense_detection_state)<transacts>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description |
| --- | --- | --- |
| `EmitterType` | `EmitterType<override>:castable_subtype(spatial_sense_emitter) = external {}` | The emitter type it pairs with. It hears emitters of this type and its subclasses. |

## Functions
| Function | Description |
| --- | --- |
| `OnSimulate` | Runs while simulating. |
| `OnEndSimulation` | Called at the end. |
| `OnBeginSimulation` | Called at the start. |
| `Subscribe` | Registers a receiver and a filter. `Cancel()` the returned value to stop. |
| `OnSpatialChange` | Called when an overlap starts and ends. Override it in a subclass. |

## Related
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
