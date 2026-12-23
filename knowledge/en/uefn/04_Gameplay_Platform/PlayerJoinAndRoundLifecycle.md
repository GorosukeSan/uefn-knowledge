# Player join and round-boundary lifecycle

> Summary: Getting the Playspace, picking up existing players and late joiners, and the patterns for rebuilding and cleaning up at round start/end. Read this first when you start writing per-player logic.
> Applies to: UEFN v43.00 | Confidence: Partially verified

## Problem / Background
- `OnBeginSimulation` is not suspends and cannot wait for devices or the Playspace to be ready. If you carry subscriptions or the Playspace across rounds, stale references and subscriptions remain in the next round.
- Players who were already in before you subscribed to `PlayerAddedEvent` are missed, because no event arrives for them.
- `OnEndSimulation` is not called in some cases, so cleanup written only there carries UI, join state and VFX over into the next game.
- Right after joining, the Character, `GetPlayerInput`, ownership checks, etc. may not be available yet.

## Solution

### 1. Re-acquire the Playspace and player subscriptions in OnRoundStarted every time
- Here `OnRoundStarted` / `OnRoundEnded` mean your own handlers registered with `SubscribeRoundStarted` (a suspends handler) / `SubscribeRoundEnded` of the `fort_round_manager` obtained with `Entity.GetFortRoundManager[]`. They are not standard component methods. Keep the returned cancelable so that subscribing and unsubscribing come as a pair.
- Call `GetPlayspaceForEntity[]` inside `OnRoundStarted`. Do not hold the Playspace across rounds.
- Put subscriptions made per round (`PlayerAddedEvent` / `PlayerRemovedEvent`, etc.) in a "per-round cancelable set", separate from subscriptions that are held across rounds.
- Logic that neither holds nor subscribes during a round ("use on demand only") is out of scope here.

### 2. Pick up both existing players and late joiners in the same function, and prevent double handling
- Do "process everyone in `GetPlayers()`" and "subscribe to `PlayerAddedEvent`" in the same synchronous block with no suspends between them. Either order, "subscribe then scan" or "scan then subscribe", leaves no gap inside a synchronous block. If you put a `Sleep` or a device-search wait between them, you drop whoever joins in the meantime.
- Make the receiving side idempotent: "do nothing if already registered" (check whether the key exists in the `[player]` map, or whether a child entity already has a view for the same player).


A complete sample (type-checked, v44.00). `OnSimulate` registers with the round manager, and round start subscribes and scans the existing players in the same synchronous block. Keep the cancelables in an array and unsubscribe by canceling each in a `for` and rebuilding the array (arrays have no `Add`).
```verse
using { /Fortnite.com/Game }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# State for one player (holds the signal that stops its watcher)
player_state := class:
    StopEvent:event() = event(){}

player_round_component<public> := class<final_super>(component):
    var ManagerCancelables:[]cancelable = array{}
    # Subscriptions made per round (a separate set from subscriptions held across rounds)
    var RoundCancelables:[]cancelable = array{}
    var PlayerStates:[player]player_state = map{}

    # Who calls it: OnSimulate registers OnRoundStarted / OnRoundEnded with the round manager
    OnSimulate<override>()<suspends>:void =
        if (Manager := Entity.GetFortRoundManager[]):
            set ManagerCancelables = array{Manager.SubscribeRoundStarted(OnRoundStarted), Manager.SubscribeRoundEnded(OnRoundEnded)}

    # OnEndSimulation may not be called, so it only calls the same cleanup as OnRoundEnded
    OnEndSimulation<override>():void =
        OnRoundEnded()
        for (C : ManagerCancelables):
            C.Cancel()
        set ManagerCancelables = array{}
        (super:)OnEndSimulation()

    # Handler registered with SubscribeRoundStarted. Re-acquire the Playspace here every time
    OnRoundStarted()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            # No suspends between subscribing and scanning the existing players
            set RoundCancelables = array{Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded), Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)}
            for (Player : Playspace.GetPlayers()):
                OnPlayerAdded(Player)

    # Round end: run everyone through the same handling as a leave, then cancel the subscriptions
    OnRoundEnded():void =
        for (Player -> State : PlayerStates):
            OnPlayerRemoved(Player)
        for (C : RoundCancelables):
            C.Cancel()
        set RoundCancelables = array{}

    # Used for both existing players and late joiners. Does nothing the second time
    OnPlayerAdded(Player:player):void =
        if (PlayerStates[Player]):
            return
        State := player_state{}
        if (set PlayerStates[Player] = State) {}
        # A Subscribe handler cannot be suspends, so spawn
        spawn{WatchPlayer(Player, State)}

    # Leave handling (round end goes through the same function)
    OnPlayerRemoved(Player:player):void =
        if (State := PlayerStates[Player]):
            State.StopEvent.Signal()
            var Remaining:[player]player_state = map{}
            for (Other -> OtherState : PlayerStates, Other <> Player):
                if (set Remaining[Other] = OtherState) {}
            set PlayerStates = Remaining

    # One watcher per player. It ends on the leave signal or when IsActive turns false
    WatchPlayer(Player:player, State:player_state)<suspends>:void =
        race:
            State.StopEvent.Await()
            loop:
                if (Player.IsActive[]):
                    Sleep(0.5)
                else:
                    break
```
- When writing it as a waiting loop: after `for (P : GetPlayers()) AddView(P)`, do `loop: AddView(Playspace.PlayerAddedEvent().Await())`.

### 3. At round end, "run everyone through the leave handling"
- In `OnRoundEnded`, feed every registered player through the normal leave handling as is (close UI, remove from the participant list, clear temporary state) and empty the map. This unifies the cleanup path with leaving.
- Make `OnEndSimulation` only a fallback in case it is not called, calling the same handling as `OnRoundEnded`.
- If a manager "clears state without notification" at round end, the side that takes diffs (such as a reporter that compares against the previous set) must also discard its previous record every round.

### 4. Gather per-player state into one object and Dispose on leave
- As in `[player]player_controller`, gather per-player state, UI, subscriptions (an array of cancelables), attached entities and `DisposedEvent` into one object. Create it and `spawn{Run()}` on join; on leave, `Dispose()` (cancel all cancelables, `DisposedEvent.Signal`) and `RemoveKey`.
- Other features only write `race: Controller.DisposedEvent.Await() / loop: ...`, and the per-player loop ends automatically on leave.
- In Scene Graph, it also works for a player_manager to create a slot entity per player and for each feature to create a view entity under it. When a feature stops, send a detach event so the view removes itself. Views of the same player communicate with events sent down (SendDown) from the slot.

### 5. Patterns for loops that watch a player
- If you use one coroutine per player, state can live in local variables rather than a map.
- Break when `Player.IsActive[]` fails inside the loop.
- For delayed display right after joining, wait inside the spawn and re-check `IsActive[]` before acting.
- `GetPlayerInput` may be unavailable right after joining, so retry on every watch tick for players not yet subscribed.
- Detect landing, takeoff and similar only at the moment the value changes from the previous one.

### 6. Assume your own global events are "re-sent every round"
- If the design re-sends your own join notification (for example `player_joined_event`) to existing players at round start, logic that grants rewards or items on that notification grants twice. Keep a separate record of "already granted in this session" for granting logic.
- Likewise, if the design sends your own leave notification (for example `player_left_event`) to everyone at round end, using it to delimit "time spent" restarts the count every round. Take real leaves from `Playspace.PlayerRemovedEvent()` (→ [PlayerLeaveCleanup](PlayerLeaveCleanup.md)).

### 7. Split initialization right after joining into two stages (Unverified: the effect and behavior were seen, but whether the ordering dependency is resolved is Unverified as of v43.10)
- When "registering" and broadcasting the "joined" notification happened at the same moment, the notification sometimes arrived before the receivers (feature A, standard-HUD adjustment, etc.) were ready. It was split into two stages: register immediately, then move to the entrance and notify one frame later.
- Right after joining there may be no character yet. If character-dependent logic (location BGM, HUD) runs only once at join, it never arrives and never plays. Apply it again after the first spawn.

### 8. You cannot cover every miss, so use a periodic watchdog to restore the "desired state" (Partially verified (v43.12 build and in-game MCP operation; live session not observed))
- Misses on join and leave remain even after you fix every notification path. A watchdog was added that, every 2 seconds during a round, compares the "desired state" with the actual state and fixes it. Examples: on the island but not registered, registered but absent, HUD not shown, re-applying the input mapping at the character's first appearance, and cleaning the `[player]` map of leavers.
- Log whenever it fixes something, as a clue to find the original miss. Keep a round generation number and stop when the round changes.
- Unverified: candidate causes for late joiners being unable to press menus or OK are that the input mapping was added "only when the count goes from 0 to 1", so one missed attempt is never retried, and that the base of the control UI was added before the character existed and left in place. A periodic re-Add may disturb input, so do it only on triggers such as the character appearing. For the policy on adding and removing mappings, see item 2 of [InputAndInteractionDevices](InputAndInteractionDevices.md) (Disputed).
- To isolate a miss in the state right after joining, check whether an error log exists on the reading side and whether "someone on the same server is normal" (→ [PlaytestVerificationAndLogging](PlaytestVerificationAndLogging.md), item 7).

### 9. For "start when everyone has finished loading", use the moment the server closes the screen as a substitute, and always add an upper limit (Partially verified (v43.10, code reading; behavior only up to BuildAll))
- As of v43.10, no way has been found to learn from Verse that a client has finished loading (the device is ready). If the server shows the loading screen for "the expected number of seconds loading takes" and then closes it, treat "everyone's screen has closed" as the end of loading.
- Always put an upper limit on the wait (for example the displayed length + 3 seconds, plus 20 seconds on the receiving side). Count a close caused by timeout, respawn, leaving or forced movement as "closed" too. If no loading screen is placed, proceed immediately. Do not wait for late joiners' loading (the start signal comes once per play).
- Treat the waiting period as "before start" too (`IsInPreGame = waiting? or counting down`). Otherwise a result screen appears when someone leaves while waiting, and late-join detection goes wrong. If the play ended or moved on while waiting, do not start (match with a play generation number → [01_VerseLanguage/SpawnGenerationGuard](../01_VerseLanguage/SpawnGenerationGuard.md)). Reset the flag on reset.

### 10. Getting the current round number (description in the v44.00 digest; Unverified in a live session)
- With Verse alone, use `fort_round_manager.RoundNumber`. If a device is placed, `round_settings_device.RoundNumber` can also be read.
- `fort_round_manager.RoundNumber` is 0 before the first round and increases by 1 at round start (already updated when the `SubscribeRoundStarted` callback runs). It keeps its value between rounds and returns to 0 at game end.

```verse
# fragment: using /Fortnite.com/Game, /Verse.org/SceneGraph and so on
GetRoundNumber(Owner:entity)<transacts><decides>:int =
    Owner.GetSimulationEntity[].GetFortRoundManager[].RoundNumber
```

### 11. A late joiner who starts as a spectator is also in `GetPlayers()` (Unverified)
- If you use the count of `GetPlayspace().GetPlayers()` as "the number playing", people who joined as spectators are counted too. An alternative is to count with a player counter device.
- There is a report that `IsSpectator[]` did not succeed for people in this state. Do not exclude by `IsSpectator[]` alone.

## Anti-patterns
- Trying to wait from Verse for a client's loading to finish / blocking the start with a wait that has no upper limit.
- Getting the Playspace in `OnBeginSimulation` and using it across rounds.
- Only scanning `GetPlayers()` without subscribing to `PlayerAddedEvent` (late joiners are ignored) / only subscribing without scanning existing players.
- Writing cleanup only in `OnEndSimulation`.
- Fetching `GetPlayerInput[]` / the Character only once right after joining and giving up on failure.

## Changes in v43
- In v43 you can also `Subscribe` to your own `event(t)` / `event()` (the return value is a `cancelable`; assigning `event(int)` to `listenable(int)` also passes; Build-verified (v43.00)). The callback is also called at runtime and is not called after `Cancel()` (Partially verified (v43.00, live session)). Up to v42 you could not `Subscribe` to your own `event` and had to wait in an `Await` loop.
- **The pattern of spawning from a Subscribe handler is still needed in v43**: the digest's `subscribable(t).Subscribe(Callback:type {_(:t):void})<transacts>:cancelable` does not allow `<suspends>` on the callback. Spawn inside the handler for logic that waits, or write it as an `Await` loop instead of `Subscribe` ([01_VerseLanguage/SubscriptionLifecycle](../01_VerseLanguage/SubscriptionLifecycle.md)).

## Related
- [PlayerLeaveCleanup](PlayerLeaveCleanup.md)
- [PlayerStateAndZoneMembership](PlayerStateAndZoneMembership.md)
- [InputAndInteractionDevices](InputAndInteractionDevices.md)
- [PlaytestVerificationAndLogging](PlaytestVerificationAndLogging.md)
- [01_VerseLanguage/SubscriptionLifecycle](../01_VerseLanguage/SubscriptionLifecycle.md)
- [01_VerseLanguage/SpawnGenerationGuard](../01_VerseLanguage/SpawnGenerationGuard.md)
