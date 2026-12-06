# Cleanup when a player leaves or drops out midway

> Summary: Which layer's state to clean up, and in what order, on leave, disconnect or forced movement. Use it when writing features that keep a participant list (zone features, UI, sequences).
> Applies to: UEFN v43.00 | Confidence: Partially verified

## Problem / Background
- If the participant list lives in several layers (for example parent zone, child feature, sequence, individual action), removing the player from only one layer leaves the leaver in the others.
- If the parent removes the participant first, the child cannot handle "who left" (the mid-leave reward is not given, or when the last player leaves it finishes early as Aborted).
- A bug where "only the receiving side of a leave event exists and nothing ever sends it" actually happened.
- Touching a weak_map (save data, etc.) keyed by a player who has left causes a runtime error.

## Solution

### 1. Take real leaves from the Playspace's PlayerRemovedEvent
- If your own global notification (a leave-notification event, etc.) is also fired at round end, it is a "tidy up" signal, not a "leave". Take time spent and mid-leave detection from `Playspace.PlayerRemovedEvent()`.

#### When a specific player's leave should stop it
- For one player's own challenge, put a leave wait on one side of a `race`. Choose this when each player progresses independently.

A complete sample (type-checked, v44.00). `OnSimulate` subscribes to joins, and a leave cancels `PlayGame`.
```verse
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

player_challenge_component<public> := class<final_super>(component):
    var Cancelables:[]cancelable = array{}

    # Who calls it: OnSimulate subscribes to joins and passes players already present through the same function
    OnSimulate<override>()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Cancelables = array{Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)}
            for (Player : Playspace.GetPlayers()):
                OnPlayerAdded(Player)

    OnEndSimulation<override>():void =
        for (C : Cancelables):
            C.Cancel()
        set Cancelables = array{}
        (super:)OnEndSimulation()

    # A Subscribe handler cannot be suspends, so spawn
    OnPlayerAdded(Player:player):void =
        spawn{ StartChallenge(Player) }

    StartChallenge(Player:player)<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            RunChallenge(Playspace, Player)

    # Stop the body when a specific player leaves
    RunChallenge(Playspace:fort_playspace, Player:player)<suspends>:void =
        race:
            AwaitLeave(Playspace, Player)   # PlayGame is canceled automatically when they leave
            PlayGame(Player)

    AwaitLeave(Playspace:fort_playspace, Target:agent)<suspends>:void =
        loop:
            Removed := Playspace.PlayerRemovedEvent().Await()
            if (Removed = Target):
                break

    # defer also runs on cancel, so put the cleanup for the leaver here
    PlayGame(Player:player)<suspends>:void =
        defer:
            Print("Challenge stopped")
        loop:
            Sleep(1.0)
```

#### When everyone's leave should stop it
- For something the whole group plays together, count leave events against the head count and stop at 0. Only the players present at the start are counted, so a leave by a late joiner does not reduce the count (it does not stop things early). If nobody was present at the start, this wait finishes at once. To include late joiners in the stop condition, also add them on the join event.

A complete sample (type-checked, v44.00).
```verse
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

team_challenge_component<public> := class<final_super>(component):
    # Who calls it: OnSimulate runs the body while waiting for everyone to leave
    OnSimulate<override>()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            race:
                AwaitEveryoneLeft(Playspace)
                PlayTeamGame()

    # Remember who was present at the start, remove each one as they leave, and finish at 0 players.
    # A leave by someone who joined after the start is not counted. If nobody was present at the start, this finishes at once without waiting (and the other side of the race, PlayTeamGame, is stopped)
    AwaitEveryoneLeft(Playspace:fort_playspace)<suspends>:void =
        var Remaining:[]player = Playspace.GetPlayers()
        loop:
            if (Remaining.Length <= 0):
                break
            Removed := Playspace.PlayerRemovedEvent().Await()
            set Remaining = for (Member : Remaining, Member <> Removed) { Member }

    PlayTeamGame()<suspends>:void =
        defer:
            Print("Team challenge stopped")
        loop:
            Sleep(1.0)
```

### 2. Pass one leave through every layer. Treat leave, defeat, respawn, forced movement and round end the same way
- Each feature receives 4 or 5 global events ("join, leave, respawn, final defeat, forced teleport") and clears its own state (UI, animation instance, audio, participant list, area membership). No state should remain whichever path the player left by.
- Give the base class of per-player UI "auto-close on leave, respawn and forced movement" and "close all at round end", and override a flag such as `KeepOnRespawn` only for HUDs that should persist.
- For a multi-layer participant list, call the removal handling of every layer (for example the sequence layer's Remove, then Round/Sequence Cleanup if a round is running, and the child feature layer's Remove, then Cleanup). Even for a leave during Ready (before start), always try to release the higher-level membership.

### 3. Order: tell the child first, and judge the end "after removal"
- Notify the subordinate (child feature) of the leave directly "before" the parent (zone) removes the participant. Make the global notification that arrives later idempotent: "do nothing if already handled".
- Do the end check (everyone down, headcount 0) "after" removing the leaver from the participant list. Before removal, the leaver is mixed into the participants at the end.
- Remove the state tag that expresses membership (a state ID, etc.) "after" sending the play-ended notification.

### 4. Do not write to a player who has left
- After leaving you cannot write to the save. Pass through an entry point that checks `Player.IsActive[]` before granting rewards, purchases or equipment (→ [SaveDataOperations](SaveDataOperations.md)).
- Design on the assumption that anything between periodic saves is lost when the player leaves.

### 5. What to stop on leave
- Hold per-player subscriptions (Eliminated, etc.) in a `[player]cancelable` map and call release (such as releasing stasis) and Cancel as a pair.
- Device state for the leaver (stasis, camera AddTo, HUD hiding, input mapping) is "removed by the feature that applied it". Forgetting to remove it does not affect the next participant, but remains for the same player across rounds.

### 6. Send the leave notification "before moving the team" (Partially verified (v43.12, live-session log))
- When leaving zone A, if you stop the camera or the song "after" moving the player to the default team, the player is already outside the device's "send only to the sender's team" target, and it does not stop. Send the leave notification first, then move.
- Re-applying the mixer also needed the order of applying the entering side 0.2 seconds after the leaving side (→ [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md), item 4).
- If the stopping logic is missing from the leave notification, a symptom can appear where the client log keeps showing "rejected an update to a sequence that cannot be observed" every frame after the sequence ends (Unverified: a candidate cause. → [SequenceAndAudioDevices](SequenceAndAudioDevices.md), item 9).

### 7. Do not leave abnormally dropped players alone (Partially verified (v43.12, live session, reproduced by movement alone))
- A player who dropped out of a zone during a sequence or a feature cannot be defeated because damage does not apply in that area. Their participant state remains, and enemy NPCs chase them and get stuck (many warnings in the log).
- For verification, it worked well to reproduce the abnormal drop with "movement only", without tools. Fix: add logic to return them to the start point of that zone within 1 second; on re-verification the warnings dropped to 0.

## Anti-patterns
- Firing your own leave notification every round and treating it as a real leave to judge time spent and mid-leave rewards.
- Cleaning up only one of the layers that hold the participant list.
- Doing the end check before the leave handling / telling the child after the parent has removed the player.
- Implementing only the receiving side of a leave event and not checking the sender (statically search for events that have 0 senders).

## Related
- [PlayerJoinAndRoundLifecycle](PlayerJoinAndRoundLifecycle.md)
- [SaveDataOperations](SaveDataOperations.md)
- [SequenceAndAudioDevices](SequenceAndAudioDevices.md)
