# sight_detection_event

> Summary: Perception event for Sight.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Perception`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Perception event for Sight.
sight_detection_event<public> := class(sense_detection_event):
    # The `sight_emitter_component` that produced this detection.
    Emitter<public>:component_handle(sight_emitter_component)

    # The `sight_detector_component` that observed this detection.
    Detector<public>:sight_detector_handle

    # The entity this perception attributes to.
    DetectedEntity<override>:entity_handle

    # The detection state at event time.
    DetectionState<override>:sense_detection_state

    # Snapshot of the sight_data at event time.
    SightData<public>:sight_data
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Emitter` | `Emitter<public>:component_handle(sight_emitter_component)` | The `sight_emitter_component` that produced this detection. |
| `Detector` | `Detector<public>:sight_detector_handle` | The `sight_detector_component` that observed this detection. |
| `DetectedEntity` | `DetectedEntity<override>:entity_handle` | The entity this perception attributes to. |
| `DetectionState` | `DetectionState<override>:sense_detection_state` | The detection state at event time. |
| `SightData` | `SightData<public>:sight_data` | Snapshot of the sight_data at event time. |

## Specification
- In the editor: when a box 500 ahead enters the view, `S:Active`; moving it directly behind gives `S:Inactive`.

## Notes
- Experimental (`@experimental`) feature.
