# hearing_detection_event

> Summary: Perception event for Hearing.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Perception`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Emitter` | `Emitter<public>:component_handle(hearing_emitter_component)` | The `hearing_emitter_component` that produced this detection. |
| `Detector` | `Detector<public>:hearing_detector_handle` | The `hearing_detector_component` that observed this detection. |
| `DetectionState` | `DetectionState<override>:sense_detection_state` | Active or Inactive for passive audible sources. Instant for one-shot pulses fired via Emit. |
| `HearingData` | `HearingData<public>:hearing_data` | Snapshot of the hearing_data at event time. |

## Notes
- Experimental (`@experimental`) feature.
