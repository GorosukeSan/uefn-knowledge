# sight_detector_handle.GetCurrentSightData

> Summary: Returns the current `sight_data` of an emitter that is being seen. Fails when no detection is ongoing.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
Use it to keep tracking a target that was spotted. `Position` is where it was seen and `DetectorPosition` is where the detector looks from. If spotting and losing it are all you need, the event's `DetectionState` is enough.

## How to use it
Call it on the event's `Detector` and pass the same event's `Emitter`. Both can stay as handles.

```verse
using { /Verse.org/Perception }
using { /Verse.org/Simulation }

# Shows the clarity every 0.5 seconds while it is in view
WatchClarity(Event:sight_detection_event)<suspends>:void =
    loop:
        if (Data := Event.Detector.GetCurrentSightData[Event.Emitter]):
            Print("clarity: {Data.Clarity}")
        else:
            break
        Sleep(0.5)
```
(type-checked, v44.10)

It fails when the detection ends, which doubles as the exit of the loop.

## Behavior and notes
On v44.00 it succeeded for a box 500 cm ahead with a `Clarity` of 1.0. It failed after the emitter's `PassiveEmissionEnabled` was set to false, so hiding a target for a while looks the same as losing it.

Up to v43.12 the detector component had a function of the same name. That one was removed in v44.00.

## Declaration
```verse
# Returns the current sight_data for the given emitter as seen by this detector.
# Fails if the detector is not currently detecting the given emitter.
GetCurrentSightData<public>(Emitter:component_handle(sight_emitter_component))<transacts><decides>:sight_data = external {}
```

## Related
- [sight_detection_event](../sight_detection_event/README.md)
- [sight_data](../sight_data/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
