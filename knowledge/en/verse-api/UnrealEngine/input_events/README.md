# input_events

> Summary: The older type that groups the events of one control. It is deprecated; use [input_events](../../Verse/input_events/README.md) from `/Verse.org/Input`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/ControlInput`

## What to use instead
The events do the same things under new names.

| Old name | New name | When it fires |
| --- | --- | --- |
| `DetectionBeginEvent` | `BeginDetectEvent` | The press started |
| `DetectionOngoingEvent` | `DetectionOngoingEvent` | Waiting to be triggered |
| `ActivationTriggeredEvent` | `TriggerActivationEvent` | The control was triggered |
| `ActivationCanceledEvent` | `CancelActivationEvent` | Released before it was triggered |
| `DetectionEndEvent` | `EndDetectEvent` | The press ended |

## Behavior and notes
To count presses, use `BeginDetectEvent`. `TriggerActivationEvent` can arrive twice for a single press.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3630}
@deprecated
# Deprecated: use 'input_events' from the '/Verse.org/Input' module instead. Input_events is a container for user input events which can be subscribed to.
# * Use the 'GetPlayerInput' and 'GetInputEvents' functions to retrieve an input_events object for a given player.
# * Low-level notifications of current user input: DetectionBeginEvent, DetectionOngoingEvent, and DetectionEndEvent.
# * High-level notifications of triggered events: ActivationTriggeredEvent and ActivationCanceledEvent.
# 
# /—----------<-------\
# DetectionBeginEvent -> DetectionOngoingEvent -> ActivationTriggeredEvent -> DetectionEndEvent
# /\                         /\                                            /
# \---------------------> ActivationCanceledEvent ----------------------/
(/UnrealEngine.com/ControlInput:)input_events<native><public>(t:type) := class:
```

## Related
- [input_events](../../Verse/input_events/README.md)
- [player_input](../../Verse/player_input/README.md)
- [ControlInput](../ControlInput/README.md)
