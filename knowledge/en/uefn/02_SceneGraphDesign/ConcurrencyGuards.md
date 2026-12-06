# Defensive patterns for asynchronous work (generation numbers, idempotent entry points, funnels, race / defer)

> Summary: Standard techniques so that spawned delayed work, notifications arriving over several paths and interruptible progress do not corrupt state: generation numbers, a once-only funnel, idempotent entry points, checking current state before Await, and race plus defer.
> Applies to: UEFN v43.00 | Confidence: Unverified (a design pattern; API names were checked against the declarations in the v43.00 digest)

## Problem / Background
- If you Hide → Show right after spawning "close after N seconds", the old Sleep finishes and closes the new display.
- There are two paths for detecting a defeat, and the notification is sent twice.
- A Signal arrives before the Await and is missed.

## Solution

### 1. Invalidate old delayed work with a generation number
- How to write it is in [01_VerseLanguage/SpawnGenerationGuard](../01_VerseLanguage/SpawnGenerationGuard.md) (advance the number on every start, and run on wake-up only if it still matches).
- The same form applies to auto-closing UI, ending a grace period right after entering an area, returning posture after an animation ends, and overwriting in a pool of effect entities.
- Make a work-in-progress flag an `?int` (the generation number), not a logic.

### 2. A funnel that guarantees once only
- Merge several detection paths into one function such as `RecordElimination(Agent)`, and ignore it if already recorded.
- Prevent double start and double end with a state enum (Idle / Running).
- Make ending one function plus an "already ended" flag. Do not re-fire after ending even if the start condition is still true, and release the flag only when you reset the state by hand.

### 3. Idempotent entry points
One component centrally manages a shared state (state tags, team, sound, HUD), and its enter and leave entry points (for example, your own `Enter` / `Leave`) give the same result however many times they are called. A feature that takes the player out just calls Leave, and when returning just calls Enter. Do not remember where to return to; always realign to the default state. Also keep a fallback for when the managing component is not placed (restore only the team).

### 4. Check the current state before Await
```verse
# fragment (IsAllReady and AgentsUpdatedEvent belong to the calling component)
AwaitReady()<suspends>:void =
    loop:
        if (IsAllReady[]) then break      # check first
        AgentsUpdatedEvent.Await()
```
A countdown is `race: CountDown() / loop{ AgentsUpdatedEvent.Await(); if (not IsAllReady[]) then break }`, which aborts and restarts the count when the condition breaks.

### 5. Centralize interruption paths with race plus defer
```verse
# fragment (Setup, Cleanup and the Await functions belong to the calling component; call RunSession from spawn or a suspends context)
RunSession(P:player)<suspends>:void =
    Setup(P)
    defer:
        Cleanup(P)
        set InProgress = false
    race:
        RunLoop(P)
        AwaitEliminated(P)
        AwaitLeft(P)
        AwaitExitButton(P)
        ForceExitEvent.Await()
```
Whichever path ends it, Cleanup runs (releasing the freeze, stopping the sequence, hiding the HUD, re-enabling buttons). Release a slot lock that prevents multiple starts in defer as well.

### 6. Avoid checks that assume "the state returns to normal"
A check such as "show only while not started" breaks from the second time onward. Looking at the actual playback state is more robust.

### 7. Arbitrate simultaneous triggers by collecting them in a short window (an idea)
Put triggers that arrive at the same time in a pending queue, take a snapshot after a short window (for example, a few frames), and run only the one with the highest priority.

### 8. Reads that do not depend on component order
For a value that races with another component's addition, read it one tick later with `Sleep(0.0)` (step 1 of [01_VerseLanguage/FrameTimingAndSleep](../01_VerseLanguage/FrameTimingAndSleep.md)).

## Anti-patterns
- Spawned delayed work that rewrites state unconditionally.
- Implementing duplicate checks separately on each receiving side (build a funnel instead).
- Awaiting a Signal without looking at the current state.

## Related
- [01_VerseLanguage/SpawnGenerationGuard](../01_VerseLanguage/SpawnGenerationGuard.md)
- [EventOrderingAndCompletionContract](EventOrderingAndCompletionContract.md)
- [InitializationAndSelfHealing](InitializationAndSelfHealing.md)
