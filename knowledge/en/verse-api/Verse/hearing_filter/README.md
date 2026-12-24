# hearing_filter
> Summary: The type of function that decides whether to receive a sound event. Pass one to `Subscribe` on a [hearing_detector_component](../hearing_detector_component/README.md).
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
Only events for which the function succeeds are delivered. Use it to ignore quiet sounds, or to react to explosions but not footsteps.

## How to use it
Receives only sounds louder than 60 decibels.

(type-checked, v44.10)
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

loud_sound_component<public> := class<final_super>(component):
    var Subscription:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Detector := Entity.GetComponent[hearing_detector_component]):
            set Subscription = option{Detector.Subscribe(Entity, OnlyLoud)}

    OnEndSimulation<override>():void =
        if (Active := Subscription?):
            Active.Cancel()
        set Subscription = false
        (super:)OnEndSimulation()

    OnlyLoud(Event:hearing_detection_event)<decides><reads>:void =
        Event.HearingData.Loudness > 60.0
```

## Behavior and notes
`Loudness` is the loudness at the source, not as heard. To take distance into account, check the distance to `HearingData.Position` as well.

It is `<reads>`, so it cannot change variables.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Predicate invoked per `hearing_detection_event`.
# The event is delivered to the subscriber only when the filter succeeds.
hearing_filter<public> := type {_(:hearing_detection_event)<decides><reads>:void}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Related
- [hearing_detector_component](../hearing_detector_component/README.md)
- [hearing_detection_event](../hearing_detection_event/README.md)
- [hearing_data](../hearing_data/README.md)
