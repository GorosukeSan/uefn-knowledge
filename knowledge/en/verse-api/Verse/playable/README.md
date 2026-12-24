# playable

> Summary: The interface shared by things you can play, pause, resume and stop. In v44.10, [timer](../timer/README.md) implements it.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## When to use it
To control a `timer`, its own type is enough. Take this type when the code does not care what it is stopping, such as a pause button that stops everything.

## How to use it
This pauses everything it was given and resumes only what it paused.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

pause_menu := class:
    # What to pause. You can put timers in directly
    Targets:[]playable = array{}

    var Paused:[]playable = array{}

    Open():void =
        Running := for (Target : Targets, Target.IsPlaying?, not Target.IsPaused?):
            Target
        for (Target : Running):
            Target.Pause()
        set Paused += Running

    Close():void =
        for (Target : Paused):
            Target.Resume()
        set Paused = array{}
```

It collects the running ones into an array before pausing, so that something that was already paused does not get resumed. It adds to `Paused` rather than replacing it, so calling `Open()` twice in a row does not lose track of what was paused.

Wait for the end with `StopEvent`. It carries a [playable_stop_reason](../playable_stop_reason/README.md), which tells you whether it ran to the end or was stopped by `Stop()`.

## Behavior and notes
These are the results with a `timer` (v44.00).

| Action | What happens |
| --- | --- |
| `Play()` again while playing | It starts over |
| `Pause()` twice | `PauseEvent` fires for the first call only |
| `Resume()` or `Stop()` before `Play()` | Nothing happens and no event fires |
| `Stop()` | It returns to the starting state and `StopEvent` carries `Explicit` |
| Reaching the end | `StopEvent` carries `Finished` |

`IsPlaying` stays `true` while paused. Read `IsPaused` as well to know whether it is moving.

It is `@experimental`, so you cannot use it in a published island.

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

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `IsPlaying` | `logic` | `true` while playing, including while paused |
| `IsPaused` | `logic` | `true` while paused |
| `PlayEvent` | `listenable(tuple())` | Fires when it goes from not playing to playing |
| `PauseEvent` | `listenable(tuple())` | Fires when it becomes paused |
| `ResumeEvent` | `listenable(tuple())` | Fires when it leaves the paused state |
| `StopEvent` | `listenable(playable_stop_reason)` | Fires when it ends, with the reason |

## Functions
| Function | Description |
| --- | --- |
| `Play` | Plays from the start, restarting if it is already playing |
| `Pause` | Pauses |
| `Resume` | Continues from where it was paused |
| `Stop` | Stops and returns to the starting state |

## Related
- [timer](../timer/README.md)
