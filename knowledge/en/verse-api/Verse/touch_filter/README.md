# touch_filter

> Summary: Predicate invoked per touch_detection_event; deciding delivers the event to the subscriber.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Perception`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Predicate invoked per touch_detection_event; deciding delivers the event to the subscriber.
touch_filter<public> := type {_(:touch_detection_event)<decides><reads>:void}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Declaration
```verse
# /Verse.org/Perception
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Predicate invoked per touch_detection_event; deciding delivers the event to the subscriber.
touch_filter<public> := type {_(:touch_detection_event)<decides><reads>:void}
```

## Syntax (Build-verified (v43.12, in the editor))
```verse
# 全部通す
AcceptAllTouch(E:touch_detection_event)<decides><reads>:void = {}

# 始まりだけ通す（例）
AcceptBeginOnly(E:touch_detection_event)<decides><reads>:void =
    E.DetectionState = sense_detection_state.Active
```
- With an empty body, `{}` always succeeds (the build passed).
- Because it is `<reads>`, state cannot be rewritten inside the filter. Do counting and recording in the receiver's `OnReceive`.
- The second example also built successfully (a form that compares an enum with `=`; Build-verified (v43.12)). It has not been run.

## Related
- [touch_detector_component.Subscribe](../touch_detector_component/Subscribe.md) / [touch_detection_event](../touch_detection_event/README.md)
