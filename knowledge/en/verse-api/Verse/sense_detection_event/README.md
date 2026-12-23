# sense_detection_event

> Summary: Common fields on every sense detection event.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Perception`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Common fields on every sense detection event.
sense_detection_event<public> := class(scene_event):
    # The entity this perception attributes to.
    DetectedEntity<public>:entity_handle

    # Whether this event begins, ends, or is a single instant detection.
    DetectionState<public>:sense_detection_state
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `DetectedEntity` | `DetectedEntity<public>:entity_handle` | The entity this perception attributes to. |
| `DetectionState` | `DetectionState<public>:sense_detection_state` | Whether this event begins, ends, or is a single instant detection. |

## Notes
- Experimental (`@experimental`) feature.
