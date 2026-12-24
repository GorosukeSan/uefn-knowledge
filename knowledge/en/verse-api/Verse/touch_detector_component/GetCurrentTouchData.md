# touch_detector_component.GetCurrentTouchData

> Summary: Returned the `touch_data` of an emitter while touching it, up to v43.12. From v44.00, use the function of the same name on the event's `Detector`.
> Applies to: UEFN v43.12 | Module: `/Verse.org/Perception`

Removed from the digest in v44.00. Use [touch_detector_handle.GetCurrentTouchData](../touch_detector_handle/GetCurrentTouchData.md) instead.

## How to rewrite it
The feature is not gone; it moved. You used to ask the detector component directly. From v44.00, ask the `Detector` of the event you received.

The argument changed too, from the emitter component itself to `component_handle(touch_emitter_component)`. The event's `Emitter` has exactly this type, so pass it as is.

To read the value again later, keep the event in a variable.

```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Answers the current contact with the emitter that was touched last
contact_reader_component<public> := class<final_super>(component):

    var LastEvent:?touch_detection_event = false

    # Pass this entity as the receiver to the detector's Subscribe
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Touch := touch_detection_event[SceneEvent]):
            case (Touch.DetectionState):
                sense_detection_state.Active => set LastEvent = option{Touch}
                sense_detection_state.Inactive => set LastEvent = false
                _ => {}
        false

    # Fails once the contact has ended
    CurrentContact()<decides><transacts>:collision_hit =
        Touch := LastEvent?
        Touch.Detector.GetCurrentTouchData[Touch.Emitter].Hit
```
(type-checked, v44.10)

## Behavior and notes
It succeeds only while the detection is ongoing. It fails before the start and after the end, so call it inside an `if` condition.

When it was run on v43.12, it failed both before the boxes overlapped and while they stayed overlapped. The same happened with a character carrying a `touch_emitter_component`. No touch notification arrived in either case, so there was no value to return.

## Declaration up to v43.12
```verse
# /Verse.org/Perception/touch_detector_component
# Return the latest touch_data cached for Emitter. Succeeds while this detector has an open contact with it, fails otherwise.
# Refreshed on every continuing-collide signal.
GetCurrentTouchData<public>(Emitter:touch_emitter_component)<transacts><decides>:touch_data = external {}
```

## Related
- [touch_detection_event](../touch_detection_event/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
