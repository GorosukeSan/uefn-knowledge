# timer and playable (the v43 standard timer and playback interface)

> Summary: How to create the `timer` (`clock` + `playable`) introduced in v43.00 and how it behaves in a live session (`StopEvent(Finished)` at the end point, PlayRate, Pause / Resume, SetSeconds, Stop returns to the start value, Start > End counts down), plus how to implement `playable` in your own class. Read this when writing a pausable in-round countdown or your own object with play/stop. Cannot be published (still experimental in the v44.00 release notes). Also covers the remaining-seconds and time / interval events (`MakeSecondsEvent` / `MakeIntervalEvent`) and the `timeline` class added in v44.10.
> Applies to: UEFN v44.10 | Confidence: Verified (1–4 on v43.00, 5–7 on v44.10; follow the per-item markers)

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
`timeline_element` in `/Verse.org/Timeline` gained `@editable Order:rational`. For elements on the same timeline, Begin / Update are called in ascending Order and End in descending order, so elements that start later end earlier, in nested order (Verified (v44.10; edit session and the digest description); the order of adding does not matter). You can write an `int` for `Order` directly (`Order := 2`). `2/1` is a failable division and gives 3512.

### 6. Timer APIs added in v44.10 (Verified (v44.10; build, digest and edit session))
- `GetRemainingSeconds()`: the seconds remaining to the end point (EndSeconds). This member has no `@experimental` (`timer` itself is experimental). It takes playback direction into account but not PlayRate. It is negative if the end point has been passed (digest description).
- The following are `@experimental` (assume they cannot be used on an island you publish):
  - `timer_event_anchor`: `Absolute` (the seconds as they are), `FromTimerStart` (that many seconds in from StartSeconds), `FromTimerEnd` (that many seconds before the end). They move together with Start / End if those change.
  - `MakeSecondsEvent(Time)` / `MakeSecondsEvent(Time, Anchor)`: returns a `timer_event` that signals when that time is passed.
  - `MakeIntervalEvent(?Interval, ?BeginTime, ?BeginAnchor, ?EndTime, ?EndAnchor)`: signals at a regular interval within the range. Nothing is signaled if `Interval` is negative or infinite, or if any argument is NaN (digest description).
  - `timer_event` is both `cancelable` and `listenable`. It stays registered with the timer until canceled, even after the timer is stopped (digest description).
```verse
using { /Verse.org/Verse }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# A 30-second round. Warns with 5 seconds left and prints the time every second
round_timer_component<public> := class<final_super>(component):
    var Subscriptions:[]cancelable = array{}

    OnSimulate<override>()<suspends>:void =
        Match := timer:
            ReferenceClock := SecondsSinceEpochClock
            StartSeconds := 0.0
            EndSeconds := 30.0
            PlayRate := 1.0
        # Once, 5 seconds before the end
        Warning := Match.MakeSecondsEvent(5.0, timer_event_anchor.FromTimerEnd)
        # Every second (also delivered at 0, right after playback starts)
        Tick := Match.MakeIntervalEvent(?Interval := 1.0)
        set Subscriptions = array{Warning.Subscribe(OnWarning), Tick.Subscribe(OnTick)}
        Match.Play()
        Match.StopEvent.Await()
        # Events stay registered with the timer even after Stop, so cancel both the subscriptions and the events
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        Warning.Cancel()
        Tick.Cancel()

    OnWarning(Seconds:float):void =
        Print("5 seconds left ({Seconds})")

    OnTick(Seconds:float):void =
        Print("{Seconds}")
```
(type-checked, v44.10)

Behaviour checked in an edit session (v44.10; a 0 → 6 timer and a 5 → 0 countdown):

| What was done | Result |
|---|---|
| Subscribe to `MakeSecondsEvent(2.0)` | Delivered on the frame 2.0 seconds into playback. The value passed is `2.0` (exactly that time) |
| `MakeIntervalEvent(?Interval := 1.0)` | Delivered at 0, 1, 2, 3 and so on. Also once right after playback starts (0), and at the end point (6) |
| An event `Cancel()`ed after `Play()` | Not delivered |
| `SetSeconds(5.0)` at 3.5 | The events at 4.0 and 4.5 in between are not delivered. The event at the landing point 5.0 is delivered on the next frame |
| `MakeSecondsEvent(1.0, FromTimerEnd)` (0 → 6) | Delivered at 5.0 |
| `MakeSecondsEvent(1.0, FromTimerStart)` on 5 → 0 | Delivered with value 4.0 (1 second into playback) |
| `MakeSecondsEvent(1.0)` (Absolute) on 5 → 0 | Delivered with value 1.0 (4 seconds into playback) |
| `PlayRate = 2.0`, play 1 s → `Pause` 1 s → `Resume`, with `MakeSecondsEvent(4.0)` | Delivered after 3 seconds of real time (speed and pause apply as they are) |
| `GetRemainingSeconds()` after reaching the end point | 0.0 (`GetSeconds()` stops at the end value) |

- Delivery is on the frame after the time passes (about 0.03 seconds late). The value is the event's own time, so use the value passed in for display and checks.

### 7. The `timeline` class (`/Verse.org/Timeline`; `@experimental`; Verified (v44.10; build, digest and edit session))
A `timeline` class for handling time-ordered elements. Assume it cannot be used on an island you publish (→ [PublishCompatibilityRules](PublishCompatibilityRules.md)).
- `AddElement` (`<decides>`; call it as `AddElement[...]`), `GetElements`, `Update(Range)` (returns `result(void, ?timeline_update_interrupt)`), `End(Reason)`.
- It does not advance on its own. Call `Update` from your own loop or tick, passing `timeline_update_range{PreviousTime, CurrentTime}`.
- A point is a `timeline_element_point` (`Time` is required, 3600 if not initialized; override `Update()`), a span is a `timeline_element_span` (override `Begin` / `Update(Range)` / `End(Reason)`).
```verse
# fragment (a shortened form of code that passed a v44.10 build)
my_point := class(timeline_element_point):
    Update<override>():?timeline_update_interrupt =
        Print("point")
        false

Run():void =
    TL := timeline{}
    if (TL.AddElement[my_point{Time := 1.0}]):
        R := TL.Update(timeline_update_range{PreviousTime := 0.0, CurrentTime := 2.0})
        if (R.GetSuccess[]) { Print("ok") }
    TL.End(false)
```

| What was done (points at 1, 2, 3 and a span 1.5–2.5, added in mixed order) | Call order and result |
|---|---|
| `Update` 0 → 4 | point 1 → Begin → Update(1.5→2) → point 2 → Update(2→2.5) → End → point 3. Ordered by time, not by order of adding |
| `Update` 4 → 0 | point 3 → Begin → Update(2.5→2) → point 2 → Update(2→1.5) → End → point 1. Reverse also works by default |
| 0 → 2, then 2 → 4 | The span continues across calls. The point at 2 is called only the first time |
| `End(false)` in the middle of the span | The span's End is called once. A second `End` calls nothing |
| `Update` of the same timeline inside a point's `Update` (re-entry) | The inner call succeeds. The outer call stops there and returns an error |
| A point's `Update` returns `option{timeline_update_interrupt{}}` | It stops there and the result is an error. The End of a span that had begun is not called (call `End` yourself if needed) |
| Range boundaries | 2 → 2 calls the point at time 2. 0 → 1 calls the point at 1, and 1 → 1.2 does not (the start is excluded, the end included) |

- Details panel (v44.10; `@editable` on a component): a field of type `timeline` is created, but you cannot add elements to it. `[]timeline_element` cannot be created in place (Partially verified). A single field with a default instance (`@editable P1:my_point = my_point{Time := 1.0}`) lets you edit the values inside, so add it with `AddElement[P1]` at start (Verified (v44.10)).
- To make a point `<concrete>`, write `var Time<override>:float = 0.0` (3602 without `var`).
- The description text mentions `playable_timeline`, but there is no declaration in v44.10.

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
