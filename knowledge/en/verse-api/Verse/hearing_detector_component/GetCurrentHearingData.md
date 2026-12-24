# hearing_detector_component.GetCurrentHearingData

> Summary: Returned the `hearing_data` of an emitter while hearing it, up to v43.12. From v44.00, use the function of the same name on the event's `Detector`.
> Applies to: UEFN v43.12 | Module: `/Verse.org/Perception`

Removed from the digest in v44.00. Use [hearing_detector_handle.GetCurrentHearingData](../hearing_detector_handle/GetCurrentHearingData.md) instead.

## How to rewrite it
The feature is not gone; it moved. You used to ask the detector component directly. From v44.00, ask the `Detector` of the event you received.

The argument changed too, from the emitter component itself to `component_handle(hearing_emitter_component)`. The event's `Emitter` has exactly this type, so pass it as is.

To read the value again later, keep the event in a variable.

```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Answers the current loudness of the emitter that started being heard last
loudness_reader_component<public> := class<final_super>(component):

    var LastEvent:?hearing_detection_event = false

    # Pass this entity as the receiver to the detector's Subscribe
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Hearing := hearing_detection_event[SceneEvent]):
            case (Hearing.DetectionState):
                sense_detection_state.Active => set LastEvent = option{Hearing}
                sense_detection_state.Inactive => set LastEvent = false
                _ => {}
        false

    # Fails once it is no longer heard
    CurrentLoudness()<decides><transacts>:float =
        Hearing := LastEvent?
        Hearing.Detector.GetCurrentHearingData[Hearing.Emitter].Loudness
```
(type-checked, v44.10)

## Behavior and notes
It succeeds only while the detection is ongoing. It fails before the start and after the end, so call it inside an `if` condition.

When it was run on v43.12, it failed even with an emitter placed inside the detection box. Do not count on a value while no notification has arrived.

## Declaration up to v43.12
```verse
# Returns the current hearing_data for the given emitter as heard by this detector.
# Fails if the detector is not currently detecting the given emitter.
GetCurrentHearingData<public>(Emitter:hearing_emitter_component)<transacts><decides>:hearing_data = external {}
```

## Related
- [hearing_detection_event](../hearing_detection_event/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
