# touch_detector_handle.GetCurrentTouchData

> Summary: Returns the current `touch_data` of an emitter that is being touched. Fails when no detection is ongoing.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
Use it to follow the contact point, for example to place sparks while two things rub together. If only the first contact matters, the event's `TouchData` is enough.

## How to use it
Call it on the event's `Detector` and pass the same event's `Emitter`. Both can stay as handles.

```verse
using { /Verse.org/Perception }
using { /Verse.org/Simulation }

# Shows the number of contact points every 0.5 seconds during the contact
WatchContacts(Event:touch_detection_event)<suspends>:void =
    loop:
        if (Data := Event.Detector.GetCurrentTouchData[Event.Emitter]):
            Print("contact points: {Data.Hit.ContactPoints.Length}")
        else:
            break
        Sleep(0.5)
```
(type-checked, v44.10)

It fails when the detection ends, which doubles as the exit of the loop.

## Behavior and notes
The value is refreshed every time a continuing-collision signal comes in. In a v44.00 run where a box was moved into the detection box with keyframes, no touch notification arrived. Things moved by keyframes, and player or NPC characters, cannot be detected by touch.

Up to v43.12 the detector component had a function of the same name. That one was removed in v44.00.

## Declaration
```verse
# Return the latest touch_data cached for Emitter. Succeeds while the detector has an open contact with it, fails otherwise. Refreshed on every continuing-collide signal.
GetCurrentTouchData<public>(Emitter:component_handle(touch_emitter_component))<transacts><decides>:touch_data = external {}
```

## Related
- [touch_detection_event](../touch_detection_event/README.md)
- [touch_data](../touch_data/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
