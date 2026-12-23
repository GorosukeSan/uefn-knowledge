# playable

> Summary: This interface describes any abstract playable object in Verse that has Play/Pause/Resume/Stop semantics
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# This interface describes any abstract playable object in Verse that has Play/Pause/Resume/Stop semantics
playable<native><public> := interface:
    # Begin updating from the starting state. Subsequent calls to Play() should restart.
    Play<public>():void

    # Pause updating. Calling Pause() when IsPaused = true should do nothing.
    Pause<public>():void

    # Resume updating. Calling Resume() when IsPaused = false should do nothing.
    Resume<public>():void

    # Pause, and reset to the initial state.
    # Should pass the `Explicit` reason to the `StopEvent`.
    # Should do nothing if `not IsPlaying`.
    Stop<public>():void

    # Indicates whether this playable is currently playing.
    var<protected> IsPlaying<public>:logic = external {}

    # Indicates whether this playable is currently paused.
    var<protected> IsPaused<public>:logic = external {}

    # Internal event used to signal when this playable has begun playing
    SignalablePlayEvent<final><protected>:event(tuple()) = external {}

    # Internal event used to signal when this playable has been paused
    SignalablePauseEvent<final><protected>:event(tuple()) = external {}

    # Internal event used to signal when this playable has been resumed
    SignalableResumeEvent<final><protected>:event(tuple()) = external {}

    # Internal event used to signal when this playable has been stopped
    SignalableStopEvent<final><protected>:event(playable_stop_reason) = external {}

    # Called after the playable transitions from `not IsPlaying` to `IsPlaying`.
    PlayEvent<final><public>:listenable(tuple()) = external {}

    # Called after the playable transitions from `not IsPaused` to `IsPaused`.
    PauseEvent<final><public>:listenable(tuple()) = external {}

    # Called after the playable transitions from `IsPaused` to `not IsPaused`.
    ResumeEvent<final><public>:listenable(tuple()) = external {}

    # Called when updating when the playable has finished or `Stop` has been called.
    # Supplies a reason for stopping, such as "finished" or "stopped explicitly".
    StopEvent<final><public>:listenable(playable_stop_reason) = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `IsPlaying` | `var<protected> IsPlaying<public>:logic = external {}` | Indicates whether this playable is currently playing. |
| `IsPaused` | `var<protected> IsPaused<public>:logic = external {}` | Indicates whether this playable is currently paused. |
| `SignalablePlayEvent` | `SignalablePlayEvent<final><protected>:event(tuple()) = external {}` | Internal event used to signal when this playable has begun playing |
| `SignalablePauseEvent` | `SignalablePauseEvent<final><protected>:event(tuple()) = external {}` | Internal event used to signal when this playable has been paused |
| `SignalableResumeEvent` | `SignalableResumeEvent<final><protected>:event(tuple()) = external {}` | Internal event used to signal when this playable has been resumed |
| `SignalableStopEvent` | `SignalableStopEvent<final><protected>:event(playable_stop_reason) = external {}` | Internal event used to signal when this playable has been stopped |
| `PlayEvent` | `PlayEvent<final><public>:listenable(tuple()) = external {}` | Called after the playable transitions from `not IsPlaying` to `IsPlaying`. |
| `PauseEvent` | `PauseEvent<final><public>:listenable(tuple()) = external {}` | Called after the playable transitions from `not IsPaused` to `IsPaused`. |
| `ResumeEvent` | `ResumeEvent<final><public>:listenable(tuple()) = external {}` | Called after the playable transitions from `IsPaused` to `not IsPaused`. |
| `StopEvent` | `StopEvent<final><public>:listenable(playable_stop_reason) = external {}` | Called when updating when the playable has finished or `Stop` has been called. Supplies a reason for stopping, such as "finished" or "stopped explicitly". |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Play](Play.md) | Begin updating from the starting state. Subsequent calls to Play() should restart. |
| [Pause](Pause.md) | Pause updating. Calling Pause() when IsPaused = true should do nothing. |
| [Resume](Resume.md) | Resume updating. Calling Resume() when IsPaused = false should do nothing. |
| [Stop](Stop.md) | Pause, and reset to the initial state. Should pass the `Explicit` reason to the `StopEvent`. Should do nothing if `not I |

## Notes
- Experimental (`@experimental`) feature.
