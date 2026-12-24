# sight_detector_component.GetCurrentSightData

> Summary: Returned the `sight_data` of an emitter while seeing it, up to v43.12. From v44.00, use the function of the same name on the event's `Detector`.
> Applies to: UEFN v43.12 | Module: `/Verse.org/Perception`

Removed from the digest in v44.00. Use [sight_detector_handle.GetCurrentSightData](../sight_detector_handle/GetCurrentSightData.md) instead.

## How to rewrite it
The feature is not gone; it moved. You used to ask the detector component directly. From v44.00, ask the `Detector` of the event you received.

The argument changed too, from the emitter component itself to `component_handle(sight_emitter_component)`. The event's `Emitter` has exactly this type, so pass it as is.

To read the value again later, keep the event in a variable.

```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Answers the current clarity of the emitter that came into view last
clarity_reader_component<public> := class<final_super>(component):

    var LastEvent:?sight_detection_event = false

    # Pass this entity as the receiver to the detector's Subscribe
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Sight := sight_detection_event[SceneEvent]):
            case (Sight.DetectionState):
                sense_detection_state.Active => set LastEvent = option{Sight}
                sense_detection_state.Inactive => set LastEvent = false
                _ => {}
        false

    # Fails once it is out of view
    CurrentClarity()<decides><transacts>:float =
        Sight := LastEvent?
        Sight.Detector.GetCurrentSightData[Sight.Emitter].Clarity
```
(type-checked, v44.10)

## Behavior and notes
It succeeds only while the detection is ongoing. It fails before the start and after the end, so call it inside an `if` condition.

When it was run on v43.12, it succeeded for a box 500 cm ahead and `Clarity` was 1.0. After that box's `PassiveEmissionEnabled` was set to false, it failed.

## Declaration up to v43.12
```verse
# Returns the current sight_data for the given emitter as seen by this detector.
# Fails if the detector is not currently detecting the given emitter.
GetCurrentSightData<public>(Emitter:sight_emitter_component)<transacts><decides>:sight_data = external {}
```

## Related
- [sight_detection_event](../sight_detection_event/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
