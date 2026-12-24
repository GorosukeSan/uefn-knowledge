# sense_detection_state

> Summary: An enum that tells whether a detection, such as seeing or hearing something, started, ended, or lasted a single moment.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

Read it from `DetectionState` on a [sense_detection_event](../sense_detection_event/README.md).

| Value | Meaning | When it arrives |
| --- | --- | --- |
| `Active` | A detection started | Came into view, entered the range of a continuous sound, was touched |
| `Inactive` | A detection ended | Went out of view, left the range of the sound, stopped touching |
| `Instant` | A detection of a single moment | A sound made with `Emit` on [hearing_emitter_component](../hearing_emitter_component/README.md) |

`Instant` has no matching end. If code that puts up a mark on `Active` and takes it down on `Inactive` also treats `Instant` as a start, the mark stays forever.

```verse
case (Detection.DetectionState):
    sense_detection_state.Active => ShowMark()
    sense_detection_state.Inactive => HideMark()
    # Instant, and values that may be added later
    _ => {}
```

It is an `enum<open>`, to which values may be added, so give `case` a `_` branch as well. Without it, a function that is not `<decides>` gets error 3512. For the whole flow from receiving the event, see the [sight_detection_event sample](../sight_detection_event/README.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Detection lifecycle stage carried on every perception event.
sense_detection_state<native><public> := enum<open>:
    # Continuous detection begins.
    Active
    # Continuous detection ends.
    Inactive
    # A single fire-and-done detection with no begin/end pairing.
    Instant
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Related
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
