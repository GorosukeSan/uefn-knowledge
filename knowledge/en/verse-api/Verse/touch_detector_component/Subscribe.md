# touch_detector_component.Subscribe (@experimental)

> Summary: Subscribe Receiver to touch events from this detector. Filter runs against each event; deciding delivers to Receiver.OnReceive (via SendDown).
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception/touch_detector_component`

## Declaration
```verse
# /Verse.org/Perception/touch_detector_component
# Subscribe Receiver to touch events from this detector. Filter runs against each event; deciding delivers to Receiver.OnReceive (via SendDown).
# Cancel the returned cancelable to unsubscribe. On the first subscriber the detector wires up its mesh collision listeners.
Subscribe<public>(Receiver:entity, Filter:touch_filter)<transacts>:cancelable = external {}
```

## Arguments and return values
| Argument | Type | Description |
|---|---|---|
| `Receiver` | `entity` | The entity that receives the event. `OnReceive` of its component is called |
| `Filter` | [touch_filter](../touch_filter/README.md) | The function of `<decides><reads>` called for each event. Only those that succeed are delivered |
- Return value: `cancelable`. Cancel with `Cancel()`. When the last subscriber cancels, the subscription to the mesh's collision events is also removed.

## Failures and effects
- `<transacts>`. It does not fail.

## Behavior in the editor
(v43.12)
- It compiled and ran in the following form (the `Subscribe` call and `Cancel()` gave no runtime error). No event arrived.
```verse
AcceptAllTouch(E:touch_detection_event)<decides><reads>:void = {}   # 空の本体で「常に成功」

touch_receiver := class<final_super>(component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Touch := touch_detection_event[SceneEvent]):
            # Touch.DetectionState / Touch.Emitter / Touch.TouchData.Hit
            false           # true を返すと伝播が止まる
        else:
            false

# 使う側
Sub := Detector.Subscribe(ReceiverEntity, AcceptAllTouch)
...
Sub.Cancel()
```
- Partially verified (v44.00, in the editor): `Pass a box (with touch_emitter, keyframed for 0.4 seconds) from above through the detection box → sequence of states received. Pass it again after Cancel` → `events=[] afterCancel=[]`

## Notes
- `listenable.Subscribe` has a known restriction: "passing a function received as an argument straight through gives error 3502 in UEFN". Whether the same happens with this `Subscribe` is unverified. Here a module-level function is passed directly.

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

AnyTouch(Event:touch_detection_event)<reads><decides>:void =
    Event.DetectionState = sense_detection_state.Active

subscribe_example := class<final_super>(component):
    var Subscription:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Detector := Entity.GetComponent[touch_detector_component]):
            set Subscription = option{Detector.Subscribe(Entity, AnyTouch)}
```
