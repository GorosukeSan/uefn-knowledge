# touch_detection_event

> Summary: Event that reports touch and release. It arrives at the `OnReceive` of a receiver subscribed to a `touch_detector_component`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## How to use it
`OnReceive` gets a `scene_event`, so cast it with `touch_detection_event[SceneEvent]`. See the sample in [touch_detector_component](../touch_detector_component/README.md) for the whole receiving side.

`Active` arrives on the first contact and `Inactive` when the last contact separates. Even if several meshes touch, you get one of each. `Instant` never comes. Values can be added to `sense_detection_state` later, so write a `_` branch in `case` as well.

Get the other entity with `DetectedEntity.GetEntity[]` and its emitter with `Emitter.GetComponent[]`.

## Behavior and notes
`TouchData` is fixed at the moment the state changed. For newer values during the contact, ask with `Detector.GetCurrentTouchData[Emitter]`.

Up to v43.12, `Emitter` and `Detector` were components and `DetectedEntity` was an `entity`. From v44.00 they are all handles, so add `GetComponent[]` or `GetEntity[]` to code from older versions.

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
| Field | Declaration | Description |
| --- | --- | --- |
| `Emitter` | `Emitter<public>:component_handle(touch_emitter_component)` | The emitter that was touched |
| `Detector` | `Detector<public>:touch_detector_handle` | The detector that felt the touch |
| `DetectionState` | `DetectionState<override>:sense_detection_state` | `Active` or `Inactive` |
| `TouchData` | `TouchData<public>:touch_data` | The contact at the moment the state changed ([touch_data](../touch_data/README.md)) |

## Related
- [touch_emitter_component](../touch_emitter_component/README.md)
- [touch_filter](../touch_filter/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
