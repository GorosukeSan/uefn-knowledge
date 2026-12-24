# hearing_detection_event
> Summary: The event that tells you a sound was heard or stopped being heard.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
It reaches `OnReceive` on the entity you registered with `Subscribe` on a [hearing_detector_component](../hearing_detector_component/README.md). Cast it with `hearing_detection_event[SceneEvent]`.

`HearingData.Position` tells where the sound was. For whose sound it was, use `DetectedEntity.GetEntity[]`.

## How to use it
A part that remembers where the last sound was, for an NPC to walk to.

(type-checked, v44.10)
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

noise_memory_component<public> := class<final_super>(component):
    var LastNoise<public>:?vector3 = false

    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Heard := hearing_detection_event[SceneEvent]
            Heard.DetectionState <> sense_detection_state.Inactive
        then:
            set LastNoise = option{Heard.HearingData.Position}
        false
```

## Behavior and notes
`DetectionState` depends on how the sound was made. A one-off `Emit` delivered a single `Instant` (v44.00). For a continuous sound, the digest describes `Active` or `Inactive`.

For a continuous sound, set `PassiveEmissionEnabled` on the emitter to `true` from Verse. It starts as `false`, and an emitter left at `false` inside the detection box produced no events (v44.00).

The type is experimental, so an island using it cannot be published.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Perception event for Hearing.
hearing_detection_event<public> := class(sense_detection_event):
    # The `hearing_emitter_component` that produced this detection.
    Emitter<public>:component_handle(hearing_emitter_component)

    # The `hearing_detector_component` that observed this detection.
    Detector<public>:hearing_detector_handle

    # Active or Inactive for passive audible sources.
    # Instant for one-shot pulses fired via Emit.
    DetectionState<override>:sense_detection_state

    # Snapshot of the hearing_data at event time.
    HearingData<public>:hearing_data
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Emitter` | `component_handle(hearing_emitter_component)` | Handle of the component that made the sound. |
| `Detector` | `hearing_detector_handle` | Handle of the component that heard it. |
| `DetectionState` | `sense_detection_state` | `Instant` for one-off sounds, `Active` and `Inactive` for continuous ones. |
| `HearingData` | `hearing_data` | The sound at that moment. |

## Related
- [hearing_detector_component](../hearing_detector_component/README.md)
- [hearing_filter](../hearing_filter/README.md)
- [hearing_data](../hearing_data/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
