# Event ordering and the "if accepted, it must complete" contract (signals, waits, confirmation)

> Summary: When several systems react to the same signal, the order depends on subscription order. Set exclusive markers before entering a wait, notify before changing state, always finish what you accepted, tell signals apart by name rather than count, confirm with a marker rather than a timed wait, and never leave an exit path that makes a waiter hang forever.
> Applies to: UEFN v43.12 | Confidence: Partially verified (checked by code tracing and the order of timestamps in logs; runtime play was confirmed only in part)

## Problem / Background
- When several components receive the same signal (event), which one runs first is not guaranteed.
- If one handler yields with `Sleep(0.0)` (wait one frame) and another does not, state changes happen in different orders.
- A waiter (`Await`) hangs forever if some exit path never fires.

## Solution

### 1. Set the marker for an exclusive state before entering a wait
- Example: on an achievement signal, the completion effect spawned its work and called `Sleep(0.0)` before setting an "in cutscene" marker. The reward step, in the same call, checked "not in cutscene" and opened a dialog, so the dialog and the effect overlapped.
- Set the marker for a state that must be exclusive (in a cutscene, moving, and so on) in the first call that happens, before any wait. Trace the call order in the code to confirm.

#### Sample: mark first, and always report completion

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

cutscene_component<public> := class<final_super>(component):
    FinishedEvent<public>:event() = event(){}
    CancelEvent<private>:event() = event(){}

    var Playing<private>:logic = false

    IsPlaying<public>()<decides><reads>:void =
        Playing?

    TryStart<public>():logic =
        if (Playing?):
            false
        else:
            # set the marker inside the call, before any wait
            set Playing = true
            spawn{Play()}
            true

    Skip<public>():void =
        CancelEvent.Signal()

    Play<private>()<suspends>:void =
        defer:
            # runs whether it finishes or is cut off
            set Playing = false
            FinishedEvent.Signal()
        race:
            Sleep(3.0)
            CancelEvent.Await()

    OnSimulate<override>()<suspends>:void =
        Started := TryStart()
        if (Started?):
            Sleep(1.0)
            if (IsPlaying[]):
                Print("dialog waits")

    OnEndSimulation<override>():void =
        # the spawned Play can outlive the component, so stop it here
        CancelEvent.Signal()
        (super:)OnEndSimulation()
```
(type-checked, v44.10)

When `TryStart` returns, `IsPlaying[]` already succeeds. Even if `Skip` cuts playback off, `defer` clears the marker and signals `FinishedEvent`, so a waiter does not get stuck. It is type-checked only and has not been run in UEFN.

### 2. Always finish what you accepted (write the contract down)
- Example: a per-seat transfer only remembered "a transfer is pending" and returned success. A phase switch fired by the same signal ended the movement before the pending transfer ran, the pending transfer was discarded, and only the character was left behind (confirmed from the order in the log). Instead of patching around it (running the pending transfer later), redesign the contract.
- The caller chooses the action (stay as is / land at the target / drop off at the target), and the interface comment states that once accepted, the move is always completed. The receiver has two stages: "moving" and "dropping off". Places that teleported directly also go through the entry point.
- When several systems react to the same signal, write the contract on the assumption that the order changes with subscription order.

### 3. Notify before you change state
- Example: when a player leaves a zone, moving the player to another team first and then stopping the camera and music failed to stop them, because the player was no longer a target of the device's "only the instigator's team" setting. Send the leave notification first, then move.
- Apply a global mix (last one wins) to the entering side after the leaving side. If removing a registration also triggers a re-apply, the setting applied later can be overwritten (unverified).

### 4. Tell signals apart by "name", not by "count"
- Example: phases were advanced by counting movements, but the signal fired for only some of them (the movements in between were handled by another mechanism), so the phase drifted. Give each phase a reference (a name) to its start trigger, and make a signal that fires from two places "only move forward".
- As of v44.00 (checked in v43.12), the times of Gameplay Event keys in a sequence cannot be read from Python or MCP ([05_Tooling_AIWorkflow/SequencerAndAnimationPython](../05_Tooling_AIWorkflow/SequencerAndAnimationPython.md)). To check whether a signal exists, inspect the sequence bindings through MCP.

### 5. Do not miss state changes: queue with Subscribe and let a waiter report them in order (unverified)
- If a single `Signal` carries only one change while the reporter waits on an `Await` loop one at a time, then in places where one operation changes several state IDs in a row (adding or removing an ID for everyone at once, adding two kinds of ID one after the other), the second and later `Signal` calls may not arrive.
- Queue the differences with `event.Subscribe` (listenable since v43.00) and wake the waiter with your own event to report them. Do not report directly inside the receiver, because the decision rule's check of required/disallowed state IDs would then run in the middle of the operation that is changing the state IDs.
- Whether changes are actually lost has not been confirmed (this is a design-time precaution). A condition of the form "exactly N items" fires on everything if N is forgotten, so report that in the startup log.

### 6. Confirm with a "marker", not a "timed wait"
- A "looks like a defeat" notification (also produced by a class change or Respawn) judged by "wait a fixed time, and if the player recovered it was not a defeat" also swallows real defeats that recover after a short time.
- The side that causes the respawn sets a marker just before it, and on receiving the notification you check whether a recent marker exists. Put the check into one confirmation component shared by all systems.

### 7. Look for exit paths that leave a waiter stuck forever
- When some code waits for a completion event but the UI disappears through respawn, defeat or a forced move, the completion event is never sent and the waiter stops. Review points for code that waits for events: does a notification fire on exit paths other than closing (abort, leaving), and is there a timeout?
- Checks of the same kind: a mid-game joiner is counted differently so a condition is met too early; a debug flag was left on.
- Causes of a whole-Verse hang can be checked mechanically against these patterns: (1) a loop with no `Sleep` / `Await` and no `break` / `return`, (2) a loop that runs only through escape routes, (3) a loop whose yielding call is only in one branch of an `if`, (4) a function that recurses into itself, (5) a cycle of scene_events that "receive and then send", (6) an immediate call from `Subscribe`.

## Anti-patterns
- Setting the exclusive marker after `Sleep(0.0)`.
- Returning success for "I only remembered a pending transfer".
- Deciding a phase from the number of signals.
- Confirming a defeat or a leave with a fixed-time wait.
- Leaving an exit path on which the waiter never fires.

## Related
- [SubscriptionAndCancelables](SubscriptionAndCancelables.md)
- [ConcurrencyGuards](ConcurrencyGuards.md)
- [SceneEventConsumption](SceneEventConsumption.md)
