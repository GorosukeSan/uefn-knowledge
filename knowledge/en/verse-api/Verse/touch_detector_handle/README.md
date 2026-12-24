# touch_detector_handle

> Summary: A handle to a `touch_detector_component`. Use it to ask for the current `touch_data` during an active detection.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
The event's `TouchData` is fixed at the moment of the transition. Ask the handle when you want values that keep changing during the contact, such as the contact point.

You cannot construct one. Use the one that arrives as `Detector` in [touch_detection_event](../touch_detection_event/README.md). To operate the detector itself, get the component back with `GetComponent[]`.

## How to use it
You need both `Detector` and `Emitter`, so the simplest way is to keep the whole event. Store it only on `Active`. Clearing it on `Inactive` would also lose the current one when a different, earlier target ends. `GetCurrentTouchData` fails once the detection is over, so nothing needs clearing.

```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Answers the current contact with the emitter that was touched last
contact_reader_component<public> := class<final_super>(component):

    var LastEvent:?touch_detection_event = false

    # Pass this entity as the receiver to the detector's Subscribe
    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Touch := touch_detection_event[SceneEvent]
            Touch.DetectionState = sense_detection_state.Active
        then:
            set LastEvent = option{Touch}
        false

    # Fails once the contact has ended
    CurrentContact()<decides><transacts>:collision_hit =
        Touch := LastEvent?
        Touch.Detector.GetCurrentTouchData[Touch.Emitter].Hit
```
(type-checked, v44.10)

## Behavior and notes
`GetCurrentTouchData` fails when no detection is ongoing. Until an event has arrived, you have no handle to ask either.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Handle to a `touch_detector_component`.
touch_detector_handle<public> := class<computes><final><epic_internal>(component_handle(touch_detector_component)):
    # Return the latest touch_data cached for Emitter. Succeeds while the detector has an open contact with it, fails otherwise. Refreshed on every continuing-collide signal.
    GetCurrentTouchData<public>(Emitter:component_handle(touch_emitter_component))<transacts><decides>:touch_data = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description |
| --- | --- |
| [GetCurrentTouchData](GetCurrentTouchData.md) | Returns the current `touch_data` of the emitter. Fails when it is not being detected. |
