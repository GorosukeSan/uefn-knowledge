# touch_detection_event

> Summary: Touch perception event. DetectionState is Active on the first mesh_part contact with an emitter, Inactive when the last separates. TouchData is a snapshot fixed at the transition; for values tracking the ongoing contact call Detector.GetCurrentTouchData during Active. Cast an incoming scene_event via touch_detection_event[E] for typed access.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Touch perception event. DetectionState is Active on the first mesh_part contact with an emitter, Inactive when the last separates. TouchData is a snapshot fixed at the transition; for values tracking the ongoing contact call Detector.GetCurrentTouchData during Active. Cast an incoming scene_event via touch_detection_event[E] for typed access.
touch_detection_event<public> := class(sense_detection_event):
    # The emitter that was touched.
    Emitter<public>:component_handle(touch_emitter_component)

    # The detector that felt the touch.
    Detector<public>:touch_detector_handle

    # Active or Inactive; touch is continuous and never emits Instant.
    DetectionState<override>:sense_detection_state

    # Snapshot of the contact for this transition.
    TouchData<public>:touch_data
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Emitter` | `Emitter<public>:component_handle(touch_emitter_component)` | The emitter that was touched. |
| `Detector` | `Detector<public>:touch_detector_handle` | The detector that felt the touch. |
| `DetectionState` | `DetectionState<override>:sense_detection_state` | Active or Inactive; touch is continuous and never emits Instant. |
| `TouchData` | `TouchData<public>:touch_data` | Snapshot of the contact for this transition. |

## Declaration (v43.10)
```verse
# /Verse.org/Perception
@available {MinUploadedAtFNVersion := 4300}
@experimental
sense_detection_event<public> := class(scene_event):
    DetectedEntity<public>:entity                    # The entity this perception attributes to.
    DetectionState<public>:sense_detection_state     # Active / Inactive / Instant

@available {MinUploadedAtFNVersion := 4300}
@experimental
touch_detection_event<public> := class(sense_detection_event):
    Emitter<public>:touch_emitter_component          # The emitter that was touched.
    Detector<public>:touch_detector_component        # The detector that felt the touch.
    DetectionState<override>:sense_detection_state   # Active or Inactive; touch is continuous and never emits Instant.
    TouchData<public>:touch_data                     # Snapshot of the contact for this transition.
```
```verse
sense_detection_state<native><public> := enum<open>:
    Active      # Continuous detection begins.
    Inactive    # Continuous detection ends.
    Instant     # A single fire-and-done detection with no begin/end pairing.
```

## Fields
| Field | Description |
|---|---|
| `DetectionState` | `Active` / `Inactive` (touch does not emit `Instant`) |
| `Emitter` | The emitter that touched |
| `Detector` | The detector that sensed it |
| `TouchData` | The contact at the moment the state changed ([touch_data](../touch_data/README.md)). The latest value during contact is `Detector.GetCurrentTouchData[Emitter]` |

## How to receive (build-verified (v43.12, in the editor))
```verse
OnReceive<override>(SceneEvent:scene_event):logic =
    if (Touch := touch_detection_event[SceneEvent]):
        StateText := case (Touch.DetectionState):
            sense_detection_state.Active => "Active"
            sense_detection_state.Inactive => "Inactive"
            _ => "Other"            # enum<open> なので _ が要る
        ...
    false
```
- Because `sense_detection_state` is `enum<open>`, `case` needs a branch for `_` (more values will be added in the future).

## Related
- [touch_detector_component](../touch_detector_component/README.md) / [touch_emitter_component](../touch_emitter_component/README.md) / [touch_filter](../touch_filter/README.md)
