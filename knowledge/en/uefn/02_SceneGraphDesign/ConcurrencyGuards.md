# Defensive patterns for asynchronous work (generation numbers, idempotent entry points, funnels, race / defer)

> Summary: Standard techniques so that spawned delayed work, notifications arriving over several paths and interruptible progress do not corrupt state: generation numbers, a once-only funnel, idempotent entry points, checking current state before Await, and race plus defer.
> Applies to: UEFN v43.00

## Problem / Background
- If you Hide → Show right after spawning "close after N seconds", the old Sleep finishes and closes the new display.
- There are two paths for detecting a defeat, and the notification is sent twice.
- A Signal arrives before the Await and is missed.

## Solution

### 1. Invalidate old delayed work with a generation number
- How to write it is in [01_VerseLanguage/SpawnGenerationGuard](../01_VerseLanguage/SpawnGenerationGuard.md) (advance the number on every start, and run on wake-up only if it still matches).
- The same form applies to auto-closing UI, ending a grace period right after entering an area, returning posture after an animation ends, and overwriting in a pool of effect entities.
- Make a work-in-progress flag an `?int` (the generation number), not a logic.

#### Sample: an auto-close that survives reopening

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

auto_close_component<public> := class<final_super>(component):
    @editable
    CloseAfterSeconds<public>:float = 3.0

    var Generation<private>:int = 0
    var IsOpen<private>:logic = false

    Show<public>():void =
        set Generation += 1
        set IsOpen = true
        spawn{CloseLater(Generation)}

    Hide<public>():void =
        # advancing the number makes the waiting old task do nothing
        set Generation += 1
        set IsOpen = false

    CloseLater<private>(MyGeneration:int)<suspends>:void =
        Sleep(CloseAfterSeconds)
        if (MyGeneration = Generation, IsOpen?):
            Hide()
            Print("closed")

    OnSimulate<override>()<suspends>:void =
        Show()
        Sleep(1.0)
        Hide()
        Show()

    OnEndSimulation<override>():void =
        # a spawned task can outlive the component, so advance the number at the end too
        set Generation += 1
        (super:)OnEndSimulation()
```
(type-checked, v44.10)

Calling `Hide` and then `Show` advances the number, so the first `CloseLater` wakes up and does nothing. Without the check, the old timer would close the new display.

### 2. A funnel that guarantees once only
- Merge several detection paths into one function such as `RecordElimination(Agent)`, and ignore it if already recorded.
- Prevent double start and double end with a state enum (Idle / Running).
- Make ending one function plus an "already ended" flag. Do not re-fire after ending even if the start condition is still true, and release the flag only when you reset the state by hand.

### 3. Idempotent entry points
One component centrally manages a shared state (state tags, team, sound, HUD), and its enter and leave entry points (for example, your own `Enter` / `Leave`) give the same result however many times they are called. A feature that takes the player out just calls Leave, and when returning just calls Enter. Do not remember where to return to; always realign to the default state. Also keep a fallback for when the managing component is not placed (restore only the team).

### 4. Check the current state before Await
```verse
# IsAllReady and AgentsUpdatedEvent belong to the calling component
AwaitReady()<suspends>:void =
    loop:
        if (IsAllReady[]) then break      # check first
        AgentsUpdatedEvent.Await()
```
A countdown is `race: CountDown() / loop{ AgentsUpdatedEvent.Await(); if (not IsAllReady[]) then break }`, which aborts and restarts the count when the condition breaks.

### 5. Centralize interruption paths with race plus defer
```verse
# Setup, Cleanup and the Await functions belong to the calling component; call RunSession from spawn or a suspends context
RunSession(P:player)<suspends>:void =
    Setup(P)
    defer:
        Cleanup(P)
        set InProgress = false
    AwaitSessionEnd(P)

# keep the race in a different function from the defer
AwaitSessionEnd(P:player)<suspends>:void =
    race:
        RunLoop(P)
        AwaitEliminated(P)
        AwaitLeft(P)
        AwaitExitButton(P)
        ForceExitEvent.Await()
```
Whichever path ends it, Cleanup runs (releasing the freeze, stopping the sequence, hiding the HUD, re-enabling buttons). Release a slot lock that prevents multiple starts in defer as well.

If the `race` is written directly in `RunSession`, the `defer` does not run when `RunSession` is stopped midway in a session that does not use the Verse VM (section 4 of [Centralizing cleanup with defer](../01_VerseLanguage/DeferCleanup.md)).

### 6. Avoid checks that assume "the state returns to normal"
A check such as "show only while not started" breaks from the second time onward. Looking at the actual playback state is more robust.

### 7. Arbitrate simultaneous triggers by collecting them in a short window
Put triggers that arrive at the same time in a pending queue, take a snapshot after a short window (for example, a few frames), and run only the one with the highest priority.

### 8. Reads that do not depend on component order
For a value that races with another component's addition, read it one tick later with `Sleep(0.0)` (step 1 of [01_VerseLanguage/FrameTimingAndSleep](../01_VerseLanguage/FrameTimingAndSleep.md)).

## Anti-patterns
- Spawned delayed work that rewrites state unconditionally.
- Implementing duplicate checks separately on each receiving side (build a funnel instead).
- Awaiting a Signal without looking at the current state.

## Related
- [01_VerseLanguage/SpawnGenerationGuard](../01_VerseLanguage/SpawnGenerationGuard.md)
- [Event ordering and the "if accepted, it must complete" contract](EventOrderingAndCompletionContract.md)
- [What you may fetch at initialization, references that go stale on rebuild, and periodic watchdogs](InitializationAndSelfHealing.md)
