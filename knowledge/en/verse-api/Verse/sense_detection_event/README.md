# sense_detection_event

> Summary: The parent of the "seen", "heard" and "touched" events. It lets you handle a detection in one place, whichever sense noticed it.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
Use it when a guard should react the same way to sound and to sight. If you need the details of one sense, cast to [sight_detection_event](../sight_detection_event/README.md), [hearing_detection_event](../hearing_detection_event/README.md) or [touch_detection_event](../touch_detection_event/README.md) instead.

There is no function that subscribes to this event alone. Pass a receiver `entity` to `Subscribe` on [sight_detector_component](../sight_detector_component/README.md) or another detector, and take the event in its `OnReceive`.

## How to use it
(type-checked, v44.10)
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Goes on the entity passed as receiver to Subscribe for sight and hearing
guard_alert_component<public> := class<final_super>(component):
    # The last one noticed
    var LastNoticed<private>:?entity_handle = false

    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            # It does not matter whether it was seen or heard
            Detection := sense_detection_event[SceneEvent]
            Detection.DetectionState <> sense_detection_state.Inactive
        then:
            set LastNoticed = option{Detection.DetectedEntity}
        false

    # Whom to chase. Fails if nobody was noticed yet or the target is gone
    GetTarget<public>()<transacts><decides>:entity =
        LastNoticed?.GetEntity[]
```

Pass the same `entity` to `Subscribe` for both eyes and ears, and this one component is enough. It ignores `Inactive` so that the guard keeps chasing the last target after losing sight of it. To give up at once, empty `LastNoticed` on `Inactive`.

## Behavior and notes
`DetectedEntity` is an `entity_handle`, not the `entity` itself. Get it with `GetEntity[]` when you need it, and treat a failure as the target being gone.

For a [sense of your own](../spatial_sense_detector/README.md), inherit from this class and add values such as the strength of a smell. Receiving code like the sample works without changes.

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
| Field | Type | Description |
| --- | --- | --- |
| `DetectedEntity` | `entity_handle` | The one that was noticed. |
| `DetectionState` | `sense_detection_state` | Started, ended, or a single moment. |

## Related
- [sense_detection_state](../sense_detection_state/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
