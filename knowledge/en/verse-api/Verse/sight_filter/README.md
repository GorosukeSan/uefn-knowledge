# sight_filter
> Summary: The type of function that decides whether to receive a sight event. Pass one to `Subscribe` on a [sight_detector_component](../sight_detector_component/README.md).
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
Only events for which the function succeeds are delivered. Put conditions here, such as ignoring allies or reacting only to nearby targets, and the receiving code stays short.

## How to use it
Receives only targets with the enemy tag.

(type-checked, v44.10)
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }

enemy_tag<public> := class(tag){}

enemy_watch_component<public> := class<final_super>(component):
    var Subscription:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Detector := Entity.GetComponent[sight_detector_component]):
            set Subscription = option{Detector.Subscribe(Entity, OnlyEnemies)}

    OnEndSimulation<override>():void =
        if (Active := Subscription?):
            Active.Cancel()
        set Subscription = false
        (super:)OnEndSimulation()

    OnlyEnemies(Event:sight_detection_event)<decides><reads>:void =
        Target := Event.DetectedEntity.GetEntity[]
        Target.ContainsTag[enemy_tag]
```

To receive everything, leave the body empty: `AnySight(Event:sight_detection_event)<decides><reads>:void = {}`.

## Behavior and notes
The filter also applies to the `Inactive` event. If you let only `Active` through, you will not know when the target is lost.

It is `<reads>`, so it cannot change variables. Do things like counting in `OnReceive`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Predicate invoked per sight_detection_event. The event is delivered to the subscriber only when the filter succeeds.
sight_filter<public> := type {_(:sight_detection_event)<decides><reads>:void}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Related
- [sight_detector_component](../sight_detector_component/README.md)
- [sight_detection_event](../sight_detection_event/README.md)
