# input_events

> Summary: Input_events is a container for user input events which can be subscribed to. * Use the 'GetPlayerInput' and 'GetInputEvents' functions to retrieve an input_events object for a given player. * Low-level notifications of current user input: BeginDetectEvent, DetectionOngoingEvent, and EndDetectEvent. * High-level notifications of triggered events: TriggerActivationEvent and CancelActivationEvent.  /—----------<-------\ BeginDetectEvent -> DetectionOngoingEvent -> TriggerActivationEvent -> EndDetectEvent /\                         /\                                            / \---------------------> CancelActivationEvent ----------------------/
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Input`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Input_events is a container for user input events which can be subscribed to.
# * Use the 'GetPlayerInput' and 'GetInputEvents' functions to retrieve an input_events object for a given player.
# * Low-level notifications of current user input: BeginDetectEvent, DetectionOngoingEvent, and EndDetectEvent.
# * High-level notifications of triggered events: TriggerActivationEvent and CancelActivationEvent.
# 
# /—----------<-------\
# BeginDetectEvent -> DetectionOngoingEvent -> TriggerActivationEvent -> EndDetectEvent
# /\                         /\                                            /
# \---------------------> CancelActivationEvent ----------------------/
input_events<native><public>(t:type) := class:
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `TriggerActivationEvent` | `TriggerActivationEvent<native><public>:listenable(tuple(player, t)) = external {}` | This input has met all required conditions and has successfully fired. Most of the time, you should bind to this event. Tuple payload: 0: the player generating |
| `CancelActivationEvent` | `CancelActivationEvent<native><public>:listenable(tuple(player, t, float)) = external {}` | This input has been canceled before activation. For example, if the key is released before a “Press and Hold” time threshold. Tuple payload: 0: the player gener |
| `BeginDetectEvent` | `BeginDetectEvent<native><public>:listenable(tuple(player, t)) = external {}` | Detection has started for this input e.g. a required key is now held down. Note: TriggerActivationEvent may also occur this frame, but this event will always be |
| `DetectionOngoingEvent` | `DetectionOngoingEvent<native><public>:listenable(tuple(player, t, float)) = external {}` | Detection for this input is still being processed. For example, a time threshold may not be met. Tuple payload: 0: the player generating this event 1: the value |
| `EndDetectEvent` | `EndDetectEvent<native><public>:listenable(tuple(player, float)) = external {}` | Detection has finished e.g. no required keys are now down. Will always fire as a pair with BeginDetectEvent. Tuple payload: 0: the player generating this event |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Input_input_events_Variance](Input_input_events_Variance.md) |  |
