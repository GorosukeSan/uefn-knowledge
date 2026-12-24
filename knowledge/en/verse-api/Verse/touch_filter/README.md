# touch_filter
> Summary: The type of function that decides whether to receive a touch event. Pass one to `Subscribe` on a [touch_detector_component](../touch_detector_component/README.md).
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
Only events for which the function succeeds are delivered. For example, to receive only the start of a touch:

(type-checked, v44.10)
```verse
using { /Verse.org/Perception }

OnlyTouchStart(Event:touch_detection_event)<decides><reads>:void =
    Event.DetectionState = sense_detection_state.Active
```

With `{}` as the body it always succeeds, so nothing is filtered. If you also need to know when contact ends, do not let only the start through.

## Behavior and notes
It is `<reads>`, so it cannot change variables. Do things like counting in the receiver's `OnReceive`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Predicate invoked per touch_detection_event; deciding delivers the event to the subscriber.
touch_filter<public> := type {_(:touch_detection_event)<decides><reads>:void}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Related
- [touch_detector_component](../touch_detector_component/README.md)
- [touch_detection_event](../touch_detection_event/README.md)
