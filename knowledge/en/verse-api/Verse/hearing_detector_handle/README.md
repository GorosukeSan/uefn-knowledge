# hearing_detector_handle

> Summary: A handle to a `hearing_detector_component`. Use it to ask for the current `hearing_data` during an active detection.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
The event's `HearingData` is the value from when hearing started. Ask the handle when you want the loudness or position again while it is still heard.

You cannot construct one. Use the one that arrives as `Detector` in [hearing_detection_event](../hearing_detection_event/README.md). To operate the detector itself, get the component back with `GetComponent[]`.

## How to use it
You need both `Detector` and `Emitter`, so the simplest way is to keep the whole event. Store it only on `Active`. Clearing it on `Inactive` would also lose the current one when a different, earlier target ends. `GetCurrentHearingData` fails once the detection is over, so nothing needs clearing.

```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Answers the current loudness of the emitter that started being heard last
loudness_reader_component<public> := class<final_super>(component):

    var LastEvent:?hearing_detection_event = false

    # Pass this entity as the receiver to the detector's Subscribe
    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Hearing := hearing_detection_event[SceneEvent]
            Hearing.DetectionState = sense_detection_state.Active
        then:
            set LastEvent = option{Hearing}
        false

    # Fails once it is no longer heard
    CurrentLoudness()<decides><transacts>:float =
        Hearing := LastEvent?
        Hearing.Detector.GetCurrentHearingData[Hearing.Emitter].Loudness
```
(type-checked, v44.10)

## Behavior and notes
`GetCurrentHearingData` fails when no detection is ongoing. Until an event has arrived, you have no handle to ask either.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Handle to a `hearing_detector_component`. Use to read the current `hearing_data` for an emitter during an active detection.
hearing_detector_handle<public> := class<computes><final><epic_internal>(component_handle(hearing_detector_component)):
    # Returns the current hearing_data for the given emitter as heard by this detector.
    # Fails if the detector is not currently detecting the given emitter.
    GetCurrentHearingData<public>(Emitter:component_handle(hearing_emitter_component))<transacts><decides>:hearing_data = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description |
| --- | --- |
| [GetCurrentHearingData](GetCurrentHearingData.md) | Returns the current `hearing_data` of the emitter. Fails when it is not being detected. |
