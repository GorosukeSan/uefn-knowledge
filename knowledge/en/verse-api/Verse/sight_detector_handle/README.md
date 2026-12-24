# sight_detector_handle

> Summary: A handle to a `sight_detector_component`. Use it to ask for the current `sight_data` during an active detection.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
The event's `SightData` is the value from when it arrived. Ask the handle when you want the current clarity or position while the target is still in view.

You cannot construct one. Use the one that arrives as `Detector` in [sight_detection_event](../sight_detection_event/README.md). To operate the detector itself, get the component back with `GetComponent[]`.

## How to use it
You need both `Detector` and `Emitter`, so the simplest way is to keep the whole event. Store it only on `Active`. Clearing it on `Inactive` would also lose the current one when a different, earlier target ends. `GetCurrentSightData` fails once the detection is over, so nothing needs clearing.

```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Answers the current clarity of the emitter that came into view last
clarity_reader_component<public> := class<final_super>(component):

    var LastEvent:?sight_detection_event = false

    # Pass this entity as the receiver to the detector's Subscribe
    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Sight := sight_detection_event[SceneEvent]
            Sight.DetectionState = sense_detection_state.Active
        then:
            set LastEvent = option{Sight}
        false

    # Fails once it is out of view
    CurrentClarity()<decides><transacts>:float =
        Sight := LastEvent?
        Sight.Detector.GetCurrentSightData[Sight.Emitter].Clarity
```
(type-checked, v44.10)

## Behavior and notes
`GetCurrentSightData` fails when no detection is ongoing. Until an event has arrived, you have no handle to ask either.

For a box 500 cm ahead it succeeded with a `Clarity` of 1.0, and it failed after the emitter's `PassiveEmissionEnabled` was set to false.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Handle to a `sight_detector_component`. Use to read the current sight_data for an emitter during an active detection.
sight_detector_handle<public> := class<computes><final><epic_internal>(component_handle(sight_detector_component)):
    # Returns the current sight_data for the given emitter as seen by this detector.
    # Fails if the detector is not currently detecting the given emitter.
    GetCurrentSightData<public>(Emitter:component_handle(sight_emitter_component))<transacts><decides>:sight_data = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description |
| --- | --- |
| [GetCurrentSightData](GetCurrentSightData.md) | Returns the current `sight_data` of the emitter. Fails when it is not being detected. |
