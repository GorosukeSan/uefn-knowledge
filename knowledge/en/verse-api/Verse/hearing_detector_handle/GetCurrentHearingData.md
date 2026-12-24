# hearing_detector_handle.GetCurrentHearingData

> Summary: Returns the current `hearing_data` of an emitter that is being heard. Fails when no detection is ongoing.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
It suits cases such as raising an NPC's alertness little by little as the loudness changes. If the start and end are all you need, the event's `DetectionState` is enough.

## How to use it
Call it on the event's `Detector` and pass the same event's `Emitter`. Both can stay as handles.

```verse
using { /Verse.org/Perception }
using { /Verse.org/Simulation }

# Shows the loudness every 0.5 seconds while it is heard
WatchLoudness(Event:hearing_detection_event)<suspends>:void =
    loop:
        if (Data := Event.Detector.GetCurrentHearingData[Event.Emitter]):
            Print("loudness: {Data.Loudness}")
        else:
            break
        Sleep(0.5)
```
(type-checked, v44.10)

It fails when the detection ends, which doubles as the exit of the loop.

## Behavior and notes
In a v44.00 run with an emitter inside the detection box, no notification arrived, so there was no chance to call this function. Make sure notifications arrive before relying on it.

Up to v43.12 the detector component had a function of the same name. That one was removed in v44.00.

## Declaration
```verse
# Returns the current hearing_data for the given emitter as heard by this detector.
# Fails if the detector is not currently detecting the given emitter.
GetCurrentHearingData<public>(Emitter:component_handle(hearing_emitter_component))<transacts><decides>:hearing_data = external {}
```

## Related
- [hearing_detection_event](../hearing_detection_event/README.md)
- [hearing_data](../hearing_data/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
