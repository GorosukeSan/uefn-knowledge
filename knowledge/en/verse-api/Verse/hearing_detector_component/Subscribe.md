# hearing_detector_component.Subscribe

> Summary: Subscribes Receiver to hearing events. When a `hearing_detection_event` from this detector passes Filter, it is sent down to Receiver. Cancel the returned cancelable to unsubscribe.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
# Subscribes Receiver to hearing events.
# When a `hearing_detection_event` from this detector passes Filter, it is sent down to Receiver.
# Cancel the returned cancelable to unsubscribe.
Subscribe<public>(Receiver:entity, Filter:hearing_filter)<transacts>:cancelable = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Place a passive emitter inside the detection box for 0.3 seconds → Emit after Cancel` → `events=[] afterCancelAndEmit=[]`

## Specification
- In the editor: placing a passive emitter inside the detection box and waiting 0.3 seconds, even with `Emit` after `Cancel`, the received event was `[]` (in this case the event itself had not arrived).

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

LoudSound(Event:hearing_detection_event)<reads><decides>:void =
    Event.HearingData.Loudness > 0.5

subscribe_example := class<final_super>(component):
    var Subscription:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Detector := Entity.GetComponent[hearing_detector_component]):
            # このエンティティが、大きな音だけを受け取る
            set Subscription = option{Detector.Subscribe(Entity, LoudSound)}
```
