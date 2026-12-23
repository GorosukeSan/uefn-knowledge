# Lifecycle layers and a single termination path that is always taken

> Summary: In a multi-stage game (one play > sequence > round), split hooks by layer and name them for what they really do, and put all end-of-play handling on a single terminal event that fires for clear, wipe-out and abort alike. This prevents double rewards and state carried over between plays.
> Applies to: UEFN v43.00 | Confidence: Unverified

## Problem / Background
- Begin was called on every round of the round loop, so a hook thought of as "set up one play" actually ran once per round (the name did not match what it did).
- On a wipe-out the abort path does not go through the sequence's "next", so cleanup placed after the sequence never ran.
- A wipe-out during the final round satisfied "current round ≥ max" and was treated as a clear.

## Solution

### 1. Three layers × two kinds of hook
| Layer | Per participant | Once overall | Distributed by |
|---|---|---|---|
| One play | `SetupPlay(Agent)` | `OnSetupPlay()` | the game body, to all descendant actions |
| Sequence | `SetupSequence(Agent)` | `OnSetupSequence()` | each sequence, only to the actions under it |
| Round | `SetupRound(Agent)` | `OnRunRound()<suspends>` | the round body |
- Make the round body cancellable with `race: OnRunRound() / EndRoundEvent.Await()`.
- Split ending into `EndRound` (normal) and `AbortRound` (abort).
- For components that do not inherit action (a HUD and the like), SendDown dedicated setup / cleanup events.

### 1b. Collect round-only placed objects and drive them directly
Round-limited placed objects such as start points and wall meshes should derive from a base `round_condition_component` (`ApplyRound` / `ResetRound`) so they can be placed anywhere in the game area. Because some of them sit as siblings of the game body (SendDown does not reach them), the body **collects them from the descendants of the game-area root and calls them directly**. When hidden, also turn off Collidable / Queryable, and return them to their placed state when the play ends. Also provide a function that narrows by kind with a `castable_subtype` argument.

### 2. Express sequence transitions with classes
```verse
# fragment
sequence_route<public> := class<abstract>{}
route_reset<public> := class(sequence_route){}          # the same sequence again (round loop)
route_next<public> := class(sequence_route):
    Sequence<public>:castable_subtype(sequence_component)
route_finish<public> := class(sequence_route){}

NextSequence<public>():sequence_route = route_finish{}   # each sequence overrides
```
- Use a state enum (Idle / Running / Aborted) to tell "End, a normal external cutoff" from "Abort, which does not advance to next".
- Make the base body default to `Sleep(Inf)` so that forgetting to override does not end immediately.

### 3. End-of-play handling on one terminal event that always fires
```verse
# fragment
FinishPlay(Reason:end_reason):void =
    if (not PlayActive?) then return
    set PlayActive = false
    Entity.SendDown(play_result_event{Reason := Reason, Stats := Stats})  # deliver results and cleanup first
    set Participants = array{}      # empty only AFTER delivering
    set Stats = map{}
```
- Decide a clear only when "the end reason is Cleared". Do not infer it from the round number.
- `PlayActive` guarantees once per play, and the reward side does not check for duplicates (receivers trust the single point).

#### Sample: routing everything through one end

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

end_reason<public> := enum:
    Cleared
    GameOver
    Aborted

play_session_component<public> := class<final_super>(component):
    FinishedEvent<public>:event(end_reason) = event(end_reason){}

    var IsActive<private>:logic = false
    var Participants<private>:[]agent = array{}

    StartPlay<public>(Agents:[]agent):void =
        if (not IsActive?):
            set IsActive = true
            set Participants = Agents

    # clear, wipe-out and abort all go through here
    FinishPlay<public>(Reason:end_reason):void =
        if (IsActive?):
            set IsActive = false
            # deliver first, then clear
            FinishedEvent.Signal(Reason)
            # if a listener already started the next play, keep the new participants
            if (not IsActive?):
                set Participants = array{}

    ReportEliminated<public>(Agent:agent):void =
        set Participants = for (Other : Participants, Other <> Agent):
            Other
        if (Participants.Length = 0):
            FinishPlay(end_reason.GameOver)
```
(type-checked, v44.10)

Once `IsActive` is off, further calls do nothing, so the reward side can trust `FinishedEvent` without checking for duplicates. Whether it was a clear comes from the reason argument, not from the round number. It is type-checked only and has not been run in UEFN.

### 4. Consolidate the end check into "zero active participants"
- On both triggers (leave and defeat), end if the number of "participants who are neither defeated nor spectating" is 0 (GameOver if some remain, Aborted if nobody is left).
- Do not compare counts (defeated count ≥ participant count). A player who left stays in only one list and the check goes wrong.
- A class change right after joining and similar causes a respawn → defeat notification, so do not count defeats during the join wait plus a grace period.
- Run the check only on leave and defeat, and do not scatter it (do not put it in individual actions).

### 5. Debug operations should also run the normal end path
"Round +1" does not rewrite the current round; it sets remaining spawns to 0 and defeats the enemies currently out so the normal end path runs. Also route the leave button to the already-verified disconnect path and do not create a new cleanup path.

### 6. Handshake for waiting on end-of-play presentation
Accept `HoldExit()` only while the end notification is being delivered; if it is called, keep the participants in the Result state, and have the result side release them with `ReleaseExit()`. If nobody calls it, return immediately as before. The body does not know what the result contains. The tallies are cleared right after delivery, so receivers must copy them on the spot.

### 7. Checklist for ending and cleanup
- (a) Are the participant list and stats carried into the next play? (Empty them after delivering the results.)
- (b) Does enemy cleanup deal fixed damage and count as a defeat? (Lower the in-progress flag first, then deal health + shield + 1 without an instigator.)
- (c) Do you register only the agents returned by the spawn call? (Subscribing to a shared SpawnedEvent mixes in other actions' enemies.)
- (d) Does a misconfiguration branch that only Prints and returns leave you stuck waiting in `Sleep(Inf)`? (Provide an Abort or a timeout.)
- (e) Do state-dependent notifications (a "ready" announcement and the like) have a state guard? (A bug re-notified everyone on leave.)

### 8. Send the final value from the normal-end hook
If the countdown display runs on `Sleep(1.0)×5` and the body on `Sleep(5.0)×1`, the split side can lag a few frames and the last "0" may not be sent. Send the final value once from the normal-end callback instead of inside the loop (not on abort). Unverified (an inference from reading code). The same content is in 3 of [01_VerseLanguage/FrameTimingAndSleep](../01_VerseLanguage/FrameTimingAndSleep.md).

### 9. Temporary disabling with one @editable switch at a single origin
To stop an unfinished feature, put an `@editable Enabled` at the single origin of all later processing (the entry condition, for example). Use a switch rather than deleting, and record how to turn it back on.

## Anti-patterns
- Putting cleanup in "the continuation of the sequence" or at the end of each action.
- Inferring the end reason by comparing round numbers or array lengths.
- Having debug features rewrite state directly.

## Related
- [01_VerseLanguage/FrameTimingAndSleep](../01_VerseLanguage/FrameTimingAndSleep.md)
- [GameLoopStepPattern](GameLoopStepPattern.md)
- [SceneEventRouting](SceneEventRouting.md)
