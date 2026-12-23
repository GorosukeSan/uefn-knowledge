# Same-frame processing order and when to use Sleep

> Summary: When several components handle the same notification in the same frame, "last one wins" order is not guaranteed and they cancel each other's settings (HUD show/hide, etc.). A side that wants to be final should delay by one frame (until the next tick) with `Sleep(0.0)`, then re-check the target's state before applying. Also note that a wait split into several Sleeps drifts a few frames at a time.
> Applies to: UEFN v43.00 | Confidence: Verified (v43.00)

## Problem / Background
- When a global broadcast (respawn, forced move, state ID change, leave handling) is handled by several receivers, and one receiver does a "restore" in the same frame, another receiver's "hide" can be erased depending on processing order.
- Same-frame dependencies cause inconsistencies, such as swapping components inside an inventory / equipment notification handler, or reading the item count before a reward grant (another receiver of the same event) has finished.
- `Sleep(T)` returns on the "frame" after the given time. With `Sleep(1.0)` ×5 versus `Sleep(5.0)` ×1, the former drifts by a few frames, and the latter's end handling may cut it off so that the last notification (showing a count of 0) is never delivered (Unverified; inferred from reading the code).

## Solution

### 1. For work that should win last, apply it after Sleep(0.0) and re-check
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

hud_hide_component<public> := class<final_super>(component):
    # Players inside the target area
    var PlayersInArea<private>:[player]logic = map{}

    # Called by whatever detects the area (an immediate context)
    OnAreaEntered<public>(Player:player):void =
        if (set PlayersInArea[Player] = true) {}
        spawn{ReapplyHideHUD(Player)}

    OnAreaExited<public>(Player:player):void =
        if (set PlayersInArea[Player] = false) {}

    ReapplyHideHUD(Player:player)<suspends>:void =
        Sleep(0.0)                          # push it after the same-frame "restore"
        if (IsStillInArea[Player]):         # they may have left while waiting, so check again
            HideHUD(Player)

    IsStillInArea(Player:player)<transacts><decides>:void =
        PlayersInArea[Player]?

    HideHUD(Player:player):void =
        Print("Hide the HUD")
```
(type-checked, v44.00)
- `Sleep(0.0)` waits until the next tick (frame, update). Verified (v43.00): `GetSimulationElapsedTime()` increased by about 0.033 s across `Sleep(0.0)` (one tick at 30 Hz). This also matches the description in the v43 digest. "Delay by one frame" follows this specification.
- Even so, state can change while waiting, so always pair Sleep(0.0) with a re-check afterwards.
- Special `Sleep` values: `0.0` = next tick, `Inf` = wait forever until cancelled (for the "branch that never wins" in a race), negative = finish immediately without yielding (when you want to switch between waiting and not by value) (backed by the digest).

### 2. Do not change the source's structure inside a notification handler
Do things like swapping components inside an inventory / equipment change notification after waiting one frame.

### 3. Send the final value once from the normal-completion hook, not inside the loop
For a final state such as the "0" of a countdown, do not leave it to a loop of split Sleeps; send it once from the sequence's normal-completion callback. Do not send it on abort.
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

countdown_display_component<public> := class<final_super>(component):
    # Signalled by whoever cuts it short
    AbortEvent<public>:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        Finished := race:
            block:
                CountDown(5)
                true
            block:
                AbortEvent.Await()
                false
        if (Finished?):
            ShowCount(0)     # send the final value once, only when it ended normally

    # Shows 5, 4, 3, 2, 1 one second apart. 0 is not shown here
    CountDown(From:int)<suspends>:void =
        for (Step := 0..From - 1):
            ShowCount(From - Step)
            Sleep(1.0)

    ShowCount(Count:int):void =
        Print("{Count}")
```
(type-checked, v44.00)

### 4. Nothing after Sleep(Inf) is reached
Write logging and cleanup before the wait.

### 5. Additional notes from the official documentation
- (Official docs; backed by the v43 digest) `GetSecondsSinceEpoch()` is a fixed value within one transaction. `SecondsSinceEpochClock.GetSeconds()`, added in v43, returns the same value (Verified (v43.00): difference 0 within the same function, and about 0.5 more after a `Sleep(0.5)`). Measure elapsed time with `GetSimulationElapsedTime()`. For in-round time that needs pause and speed-up, the v43 `timer` can also count it (`@experimental`; → [TimerAndPlayable](TimerAndPlayable.md)). Calling it twice in one transaction gives a difference of 0, so it cannot measure processing time, and doing a cooldown check twice in one transaction always rejects the second. `using { /Verse.org/Verse }` is required.
- (Official docs) To measure processing time, wrap the expression in `profile("tag"):`. The expression's value is returned as is, and the run time appears in the log.
- (Official docs) Cancellation only takes effect at suspension points. Put `Sleep(0.0)` in long loops (→ [ConcurrencyRules](ConcurrencyRules.md), section 8).

### 6. Patterns to lighten per-frame work (Unverified: patterns checked by build only; performance not measured)
- Re-reading the positions of many objects every frame, per player, and rebuilding an array → read once at the start of the frame, reuse it, and narrow by radius first.
- Issuing `scene_event` queries every frame even when nobody is there → only when someone is there, every 0.1–0.2 s.
- Searching for and rewriting line-like entities every frame → remember them and write only when an end moves by a threshold (e.g. 3 cm).
- Sending the whole HUD even when nothing changed → send only when there is a difference ([03_UI_Presentation/UIStateSynchronization](../03_UI_Presentation/UIStateSynchronization.md)).
- Effects that move many entities every frame → use a single Niagara system ([03_UI_Presentation/NiagaraAndCharacterVFX](../03_UI_Presentation/NiagaraAndCharacterVFX.md), section 6).
- Spawning enemies and the like in one frame all at once → spawn one per frame.

### 7. Integrate periodic work using the time that actually elapsed (Partially verified (v43.00–v43.12; cause identified by reading the code, improvement in the editor not confirmed))
- Movement ran at a fixed interval, but a different interval's worth of time was added to the acceleration, so acceleration and deceleration took effect off from what was intended. Use the same value (or the measured elapsed time) for the interval constant and the time used in integration.
- When investigating jitter, also remove writes of the same value every time and repeated move commands while stopped.

### 8. Set the mark for a state that must be exclusive before `Sleep(0.0)` (Partially verified (v43.00–v43.12; call order traced in code))
- One handler did `spawn` and set the "playing" mark only after waiting a frame with `Sleep(0.0)`, while another handler in the same call judged "not playing" and ran, so the two overlapped. Under some conditions they do not overlap, which makes it hard to find. Set the mark inside the first call that occurs, before waiting (→ [EventAndTaskSemantics](EventAndTaskSemantics.md), section 7).

### 9. `Sleep` and `GetSimulationElapsedTime` are affected by Sequencer time dilation (Unverified: from a public post as of 2024-09, not checked on the current version)
- While Sequencer changes the rate at which time passes, both the wait of `Sleep()` and the advance of `GetSimulationElapsedTime()` change too. An update meant to run every 0.5 seconds was logged every 1.0 seconds.
- `GetSecondsSinceEpoch()` is world time, so it is not affected. For work that must count real time alongside a sequence that uses time dilation, measure with differences of this one. Logging both differences side by side also shows whether dilation is in effect.

## Anti-patterns
- Depending on a processing order that "happens to work" (receive order is not fixed).
- Not re-checking the target's state after `Sleep(0.0)` (they may have left or changed state in the meantime).

## Related
- [TimerAndPlayable](TimerAndPlayable.md)
- [ConcurrencyRules](ConcurrencyRules.md)
- [EventAndTaskSemantics](EventAndTaskSemantics.md)
- [03_UI_Presentation/UIStateSynchronization](../03_UI_Presentation/UIStateSynchronization.md)
- [03_UI_Presentation/NiagaraAndCharacterVFX](../03_UI_Presentation/NiagaraAndCharacterVFX.md)
