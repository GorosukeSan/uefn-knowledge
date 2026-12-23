# Real-time schedule design (one clock, pure evaluation, write only on change)

> Summary: The shape to use when you line up many events, countdowns and daily rollovers driven by real time (`GetSecondsSinceEpoch`). Keep exactly one loop in the world and wake it on whole-second boundaries; make each schedule a pure function that returns its state from the current time T; and have the display side write only when the value differs from last time. Count remaining days as `Floor(seconds/86400)`, not by calendar. Read this when creating something new on real time or lightening an existing every-second loop.
> Applies to: UEFN v43.00 | Confidence: Unverified (the design rests on estimates and reasoning from reading code; API behavior states its basis per section)

## Problem / Background
- If every schedule component has its own `Sleep(1.0)` loop with a random start offset, K of them wake K times per second. The phases differ, so numbers placed side by side do not switch in the same second.
- If the display side (digit mesh `Visible`, material values, widget `SetText` / `SetVisibility`, sign `SetText`) is written unconditionally every second, writes to replicated properties pile up as "digits x seconds" and "players x seconds" even when values did not change. It does not stop outside the event period either.
- Writing the epoch-seconds to date conversion as a loop that subtracts one year at a time from 1970 costs a bit over 50 iterations and object creation per call. Calling it per digit every second is wasteful (Unverified; an estimate from reading code).
- Unverified (a calculation from reading code): if you split a duration into years, months and days and add it back with "month = 30 days", the result is off by 1 to 2 days from 31 days on (45 days becomes 1 month 14 days becomes 44 days; 59 days becomes 58 days).
- All of these are problems of construction, not speed, and they disappear at once by using the fact that every real-time value can be recomputed from T.

## Solution

### 1. Make every value a pure function of "current time T"
- A schedule (start epoch seconds, length, interval, lead time, mode) is **data** and has no loop. It has only `Evaluate(T:float)<computes>:schedule_snapshot`.
- `schedule_snapshot` is a struct (`State`, `CycleIndex:int`, `CycleStart`, `Elapsed`, `Remaining`, `UntilNextStart`). Build it once per tick and distribute and reuse it on the display side.
- For repetition, the quotient of "elapsed since start / period" is `CycleIndex`, and `CycleStart = Start + CycleIndex x period`.
- Do **not store** state, remaining time, elapsed time, cycle number or display values. After a server restart, a mid-way join or a redo, they come out the same from T. What you store is only the `@editable` settings and, if needed, "the last cycle number joined, `CycleIndex:int`" (to prevent claiming a reward twice). If you store a time, store it as int seconds.

### 2. One loop in the world, woken on whole-second boundaries
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

realtime_clock_component<public> := class<final_super>(component):
    var DebugOffsetSeconds<private>:float = 0.0
    var LastNow<private>:float = 0.0
    SecondEventInternal<private><final>:event(float) = event(float){}
    SecondEvent<public><final>:listenable(float) = MakeProxyListenable(SecondEventInternal)

    Now<public>()<transacts>:float =             # it writes a var, so <reads> is not enough
        set LastNow = Max(GetSecondsSinceEpoch() + DebugOffsetSeconds, LastNow)   # monotonic even if the clock goes back
        LastNow

    OnSimulate<override>()<suspends>:void =
        Tick(Now())                                # once right after start; state is decided first even for a server started midway
        loop:
            T := Now()
            Wait := if (C := Ceil[T]) then C * 1.0 - T + 0.02 else 1.0   # Ceil is <decides>
            Sleep(Wait)                            # wakes just after the next whole second (Sleep is frame-based, about 0.033 s)
            Tick(Now())

    Tick<private>(T:float):void =
        # 1) Evaluate all schedules and Signal StateChanged only for those whose State or CycleIndex differs from last time
        # 2) then SecondEventInternal.Signal(T) (this order stops the display side from writing once with a stale state)
        SecondEventInternal.Signal(T)
```
(type-checked, v44.00. The schedule evaluation in 1) is omitted)
- The time is `GetSecondsSinceEpoch()` (`/Verse.org/Verse`, `<reads>`). **The value does not change within the same transaction** (as described in the v43 digest; see section 5 of [01_VerseLanguage/FrameTimingAndSleep](../01_VerseLanguage/FrameTimingAndSleep.md)), so values within one tick naturally agree. `SecondsSinceEpochClock.GetSeconds()` in v43 gave the same value (Partially verified (v43.00)).
- Do not use v43's `timer` for real-time schedules. It is for "in-round time" that can be stopped or sped up, and it is also `@experimental` (the v43.00 build shows no warning, but how it is treated on publish is unconfirmed; see [01_VerseLanguage/TimerAndPlayable](../01_VerseLanguage/TimerAndPlayable.md)).
- Use `GetSimulationElapsedTime()` only for "relative time inside a round" (such as an in-game countdown that can be paused). Real-time schedules cannot be stopped, so put anything you want to stop on a separate track.
- Keep the debug time offset **in one place, the clock** (if each schedule holds one, items side by side drift apart). Put an interval limit on the override and disable it in production (see [04_Gameplay_Platform/DebugFeaturesAndPublishSafety](../04_Gameplay_Platform/DebugFeaturesAndPublishSafety.md)).
- The same shape works for anything that does "the same periodic calculation for many things": distances between NPCs (if each NPC compares against everyone every 0.25 seconds it is O(P^2), and positions are read twice each time), in-range checks, and bulk HUD updates. One manager looks at them all at once. Unverified (the load difference is an estimate from reading code).
- When many schedules ride on one clock, wake-ups go from K per second to 1, and date-time conversions go from digits x seconds to about once per minute (Unverified; an estimate from reading code). Do not expect agreement within 1 second across servers.

### 3. Distribute only changes in state. For mid-way joins and time jumps, use `ApplyCurrent`
- State notification is `StateChangedEventInternal<private>:event(tuple(old, new))` plus a public listenable via `MakeProxyListenable` (see section 3 of [01_VerseLanguage/CustomEventsAndAwaitLoops](../01_VerseLanguage/CustomEventsAndAwaitLoops.md)). Signal only when `State` or `CycleIndex` differs from last time.
- In addition to subscribing to state changes, an Action (Kit) has one **`ApplyCurrent(Snapshot)`**, written so that calling it any number of times with the same value gives the same result (idempotent). When to call it:
  - The server starts in the middle of the event period: treat Ongoing on the first tick as "align to the current position", not as "the start of NotStarted to Ongoing". For a sequence, `Play` + `SetPlaybackTime(Elapsed)`, and do not play it if the allowed time has passed (see [03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md)).
  - A mid-way join: `ApplyCurrent` for that person only. Do not resend to everyone.
  - Time was jumped for debugging: do not replay every intermediate change; call `ApplyCurrent` once for everyone.
- For monitoring player state, do not spawn N coroutines per Action; have each Action `Subscribe` once to the manager's `listenable(tuple(player, state))`.

### 4. The display side writes only when the value differs from last time
- For digit meshes, material values, signs, and widget text / visibility / enabled, **remember the last written value and write only when it differs**. Second digits are written once per second, minute digits once per minute, and day digits once per day (see section 4 of [03_UI_Presentation/MaterialParametersFromVerse](../03_UI_Presentation/MaterialParametersFromVerse.md) and the change detection in [01_VerseLanguage/FailableIdioms](../01_VerseLanguage/FailableIdioms.md)).
- For per-player UI (such as a 5-minutes-before countdown), switch show and hide only on the change "entered / left the period". Do not send `Hide()` every second to all players outside the period.
- For the countdown number, either of these.
  - (a) Leave it to `timer_device`: on entering the period, `SetActiveDuration(remaining seconds, Agent)` then `Start(Agent)` (v43 digest; an overload with Agent exists). Counting is done client side, so once per person is enough. Unverified (appearance and sync drift).
  - (b) If it goes into a Verse field, write it only to players in the period, and only once when the integer changes.
- Rather than watching position (for example, whether the player moved during an emote) with `GetTransform()` every frame per participant, use a 0.1 to 0.25 second interval, or an input or volume event.

### 5. Dates, remaining days and precision
- Get **remaining days directly with `Floor(remaining seconds / 86400)`**. Do not split into years, months and days and add back (the 30-day drift in the background).
- For dates such as "switches at 5 o'clock every day", compare as a **day number** with `Floor((T + TimeZoneOffset - 5h) / 86400)`. For a time zone without daylight saving, a fixed offset (for example +9h = 32400 seconds) is enough.
- Do the epoch-seconds to date conversion only when the display changes (for example once a minute). Use a calculation that gets year, month and day from the day count in one go (civil-from-days), not a year loop. There is no date-time type in Verse as of v43.00.
- **float precision**: Verse's float is double precision, so epoch seconds (about 1.8e9) can be handled as is. But **material parameters are single precision**, and passing epoch seconds as is rounds them to steps of about 128 seconds. Pass small derived values such as digit values or remaining seconds. Unverified (general single-precision reasoning; not measured in a UEFN material).

## Anti-patterns
- Giving each schedule component its own `Sleep(1.0)` loop with a random start offset (phases scatter and wake-ups are multiplied by K).
- Writing `set Mesh.Visible` / material values / `SetText` / `SetVisibility` every second or every tick even when values have not changed.
- Sending `Hide()` every second to all players outside the event period.
- "Remembering" state and remaining time in saves or vars instead of recomputing from T (it drifts on mid-way joins and restarts).
- Adding days back with "month = 30 days". Passing epoch seconds to a single-precision material parameter.
- Waiting for another Manager to be ready with `Sleep(0.1)` (it does not guarantee order. Wait for a ready event; see [ManagerAndRegistryLookup](ManagerAndRegistryLookup.md)).

## Related
- [EventHubAndActionPlugins](EventHubAndActionPlugins.md)
- [ManagerAndRegistryLookup](ManagerAndRegistryLookup.md)
- [01_VerseLanguage/FrameTimingAndSleep](../01_VerseLanguage/FrameTimingAndSleep.md)
- [01_VerseLanguage/TimerAndPlayable](../01_VerseLanguage/TimerAndPlayable.md)
- [01_VerseLanguage/CustomEventsAndAwaitLoops](../01_VerseLanguage/CustomEventsAndAwaitLoops.md)
- [03_UI_Presentation/MaterialParametersFromVerse](../03_UI_Presentation/MaterialParametersFromVerse.md)
- [03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md)
- [04_Gameplay_Platform/DebugFeaturesAndPublishSafety](../04_Gameplay_Platform/DebugFeaturesAndPublishSafety.md)
