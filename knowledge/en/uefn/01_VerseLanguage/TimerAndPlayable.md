# timer and playable (the v43 standard timer and playback interface)

> Summary: How to create the `timer` (`clock` + `playable`) introduced in v43.00 and how it behaves in the editor (`StopEvent(Finished)` at the end point, PlayRate, Pause / Resume, SetSeconds, Stop returns to the start value, Start > End counts down), plus how to implement `playable` in your own class. Read this when writing a pausable in-round countdown or your own object with play/stop. Cannot be published (still experimental in the v44.00 release notes).
> Applies to: UEFN v43.00 | Confidence: Verified (v43.00)

## Problem / Background
- Up to v42, counting time meant writing a `Sleep` loop or differences of `GetSimulationElapsedTime()` yourself. Pause, fast-forward and rewind were also DIY (`timer` / `playable` / `clock` did not exist up to v42).
- In the v43 digest, `timer := class(clock, playable)` is in `/Verse.org/Verse`, and `playable` / `playable_stop_reason` are in the same place. Both are `@available{MinUploadedAtFNVersion := 4300}` and `@experimental`.
- `ReferenceClock:clock` is `@editable` with no default, and the digest did not make clear what to pass to construct one.

## Solution
### 1. How to create one: `ReferenceClock := SecondsSinceEpochClock`
`clock` is an `<epic_internal>` interface and cannot be implemented yourself (digest declaration). The only thing you can pass is the standard `SecondsSinceEpochClock`, and it works (Verified, v43.00).
```verse
using { /Verse.org/Verse }
using { /Verse.org/Simulation }

# Create a timer that counts from 10 seconds to 0 and wait until it ends
countdown_runner<public> := class:
    # Call from a suspends context (e.g. a component's OnSimulate)
    RunCountdown<public>()<suspends>:playable_stop_reason =
        Countdown := timer:
            ReferenceClock := SecondsSinceEpochClock
            StartSeconds := 10.0   # A countdown if Start > End
            EndSeconds := 0.0
            PlayRate := 1.0
        Countdown.Play()
        # Returns Finished when it reaches the end point, Explicit if Stop() is called first
        Countdown.StopEvent.Await()

    # The caller: use the return value to tell "time ran out" from "was stopped"
    RunRound<public>()<suspends>:void =
        Reason := RunCountdown()
        case (Reason):
            playable_stop_reason.Finished => Print("Time is up")
            playable_stop_reason.Explicit => Print("Stopped early")
            _ => {}   # enum<open>, so _ is needed for values added later
```
(type-checked, v44.00)
- `SecondsSinceEpochClock.GetSeconds()` returns the same value as `GetSecondsSinceEpoch()` (Verified, v43.00; -> [FrameTimingAndSleep](FrameTimingAndSleep.md)).

### 2. Behavior confirmed in the editor (v43.00)
| Operation | Result |
|---|---|
| `Play()` with Start 0 -> End 1 | After 0.5 s, `GetSeconds()` is about 0.49. At 1.0 it stops, `StopEvent` gets `Finished`, and `IsPlaying` is false |
| `PlayRate := 2.0` | About 0.99 after 0.5 s (double speed) |
| `Pause()` | The value does not advance. `Resume()` continues from there |
| `SetSeconds(7.0)` | `GetSeconds()` becomes 7.0 (you can jump to the middle) |
| `Stop()` | The value returns to `StartSeconds` and `StopEvent` gets `Explicit` |
| Start 3 -> End 2 | Decreases 2.5 -> 2.0 and `Finished` (usable as a countdown) |
- The value is updated per frame, so do not design around reading the exact end-point value every frame. Receive the end with `StopEvent`.
- `playable_stop_reason` is an `enum<open>` (`Explicit` / `Finished`). Write `_` in a case.
- Spec comments (digest): a second `Play()` restarts from the beginning, and `Pause()` while `IsPaused` and `Stop()` while not playing do nothing. Unverified (not tried in the editor)

#### When you accept pause requests
Race a branch that waits for the end against a loop branch that waits for pause requests. When the end point is reached, the StopEvent branch wins and the loop branch is cancelled.
```verse
using { /Verse.org/Verse }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

pausable_countdown_component<public> := class<final_super>(component):
    # Signalled by whoever pauses / resumes (menu logic, etc.)
    PauseRequested<public>:event() = event(){}
    ResumeRequested<public>:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        Countdown := timer:
            ReferenceClock := SecondsSinceEpochClock
            StartSeconds := 30.0
            EndSeconds := 0.0
            PlayRate := 1.0
        Countdown.Play()
        race:
            Countdown.StopEvent.Await()        # this branch wins when the end point is reached or Stop() is called
            HandlePauseRequests(Countdown)     # a loop that never ends. Cancelled when it loses
        Print("Countdown ended")

    HandlePauseRequests(Countdown:timer)<suspends>:void =
        loop:
            PauseRequested.Await()
            Countdown.Pause()
            ResumeRequested.Await()
            Countdown.Resume()
```
(type-checked, v44.00)

### 3. Handling `@experimental`
- In v43.00, BuildAll with timer code produced no warning 2304, and it ran in an editing session (Verified, v43.00).
- However, the digest still marks it `@experimental`. The v44.00 release notes say `timer` / `playable` remain experimental and cannot be published (release notes (v44.00)). Whether it is blocked at publish time in v43.00 is not confirmed (Unverified). For an island you will publish, prepare non-experimental alternatives (differences of `GetSimulationElapsedTime()`, `timer_device`) (-> [ApiBehaviorGotchas](ApiBehaviorGotchas.md)).
- Do not use it for real-time scheduling. Compute real time from `GetSecondsSinceEpoch()` each time (-> [02_SceneGraphDesign/RealTimeClockAndSchedule](../02_SceneGraphDesign/RealTimeClockAndSchedule.md)). A timer suits "time inside a round that you pause or speed up".

### 4. Implement `playable` in your own class
`playable` is an interface; implement `Play` / `Pause` / `Resume` / `Stop`. Write the state `var<protected> IsPlaying` / `IsPaused` yourself and Signal the `<protected>` `Signalable*Event` for notification. Subscribers Await / Subscribe to the public `PlayEvent` / `StopEvent` and so on. The `PlayEvent` and `StopEvent(Explicit)` signaled in a custom class reached subscribers (Verified, v43.00).
```verse
using { /Verse.org/Verse }

my_playable<public> := class(playable):
    Play<override>():void =
        set IsPlaying = true
        set IsPaused = false
        SignalablePlayEvent.Signal()
    Pause<override>():void =
        if (IsPlaying?, not IsPaused?):
            set IsPaused = true
            SignalablePauseEvent.Signal()
    Resume<override>():void =
        if (IsPaused?):
            set IsPaused = false
            SignalableResumeEvent.Signal()
    Stop<override>():void =
        if (IsPlaying?):
            set IsPlaying = false
            set IsPaused = false
            SignalableStopEvent.Signal(playable_stop_reason.Explicit)
```
(type-checked, v44.00)
- When it ends naturally, `SignalableStopEvent.Signal(playable_stop_reason.Finished)`.
- The "protected event + public listenable" shape is a model for your own public events (-> [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)).
- The four methods have no specifiers (`:void`). They cannot be called from a `<transacts>` function or a failure context (-> [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)).

### 5. `timeline_element.Order` (added in v43)
`timeline_element` in `/Verse.org/Timeline` gained `@editable Order:rational`. For elements on the same timeline, Begin / Update are called in ascending Order and End in descending order (per the digest). Elements that start later end earlier, in nested order. Not tried in the editor (Unverified).

## Anti-patterns
- Trying to write your own clock to pass as `ReferenceClock` (`clock` is `<epic_internal>`).
- Reading the timer value every frame and comparing "did it reach the end" (wait for `StopEvent`).
- Closing a `StopEvent` case with only `Explicit` / `Finished` (it is an `enum<open>`, so `_` is needed).
- Depending on timer with no alternative on an island you plan to publish.

## Related
- [FrameTimingAndSleep](FrameTimingAndSleep.md)
- [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
- [ApiBehaviorGotchas](ApiBehaviorGotchas.md)
- [02_SceneGraphDesign/RealTimeClockAndSchedule](../02_SceneGraphDesign/RealTimeClockAndSchedule.md)
