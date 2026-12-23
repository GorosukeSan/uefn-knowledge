# First player to reach the target score wins

> Summary: For rules such as "first to 5 points". Points are counted per player and the game ends for whoever reaches the target.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
Two players can score at almost the same moment, and players can leave mid-game. The score table has to handle both.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

round_score_device := class(creative_device):

    # Trigger that gives 1 point to whoever activates it
    @editable
    ScoreTrigger:trigger_device = trigger_device{}

    @editable
    EndGameDevice:end_game_device = end_game_device{}

    @editable
    MessageDevice:hud_message_device = hud_message_device{}

    @editable
    TargetScore:int = 5

    var Scores:[player]int = map{}
    var Finished:logic = false
    var Subscriptions:[]cancelable = array{}

    ScoreText<localizes>(Score:int, Target:int):message = "Score {Score} / {Target}"

    OnBegin<override>()<suspends>:void =
        # Clear what a previous run may have left
        set Scores = map{}
        set Finished = false
        set Subscriptions = array:
            ScoreTrigger.TriggeredEvent.Subscribe(OnTriggered)
            GetPlayspace().PlayerRemovedEvent().Subscribe(OnPlayerRemoved)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnTriggered(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            AddScore(Agent)

    AddScore(Agent:agent):void =
        # Ignore points after the winner is decided
        if (not Finished?, Player := player[Agent]):
            NewScore := (Scores[Player] or 0) + 1
            if (set Scores[Player] = NewScore):
                MessageDevice.Show(Player, ScoreText(NewScore, TargetScore), ?DisplayTime := 2.0)
            if (NewScore >= TargetScore):
                set Finished = true
                EndGameDevice.Activate(Player)

    OnPlayerRemoved(Player:player):void =
        var Remaining:[player]int = map{}
        for (Key -> Value : Scores, Key <> Player):
            if (set Remaining[Key] = Value) {}
        set Scores = Remaining
```

### How it flows
1. At the start, subscribe to the scoring trigger and the leave event.
2. When the trigger fires, `AddScore` adds one point and shows it to that player.
3. On reaching the target, set `Finished` and run the end game device.

"Whose action earns a point" and "how a point is added" are kept apart so the source is easy to replace. `AddScore` only takes an `agent`, so it can be reused unchanged when points come from eliminations.

### Explanation
#### Unwrap `?agent` at the entrance
```verse
# fragment
    OnTriggered(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            AddScore(Agent)
```
`TriggeredEvent` is a `listenable(?agent)` and sends `false` when no agent caused it. Unwrapping the `?agent` is the receiver's job, so `AddScore` only ever gets someone who exists.

#### Put the reasons to ignore in one `if`
```verse
# fragment
        if (not Finished?, Player := player[Agent]):
```
After the winner is decided, and for a non-human `agent`, the answer is the same: do nothing. Because the treatment is the same, they are listed together rather than nested.

Without `Finished`, the ending would run again when the winner fires the trigger once more or another player reaches the target right after.

#### Add the first point with the same expression
```verse
# fragment
            NewScore := (Scores[Player] or 0) + 1
```
For a player with no score yet, `Scores[Player]` fails and the 0 on the right of `or` is used. The right side cannot fail, so neither can the whole expression, and it can stand outside an `if` ([or](../../verse-language/or.md)).

The parentheses are required. `or` binds more loosely than `+`, so `Scores[Player] or 0 + 1` means "the record if there is one, otherwise 1". It compiles without an error, and the score never gets past 1.

#### Do not merge the write with the win check
```verse
# fragment
            if (set Scores[Player] = NewScore):
                MessageDevice.Show(Player, ScoreText(NewScore, TargetScore), ?DisplayTime := 2.0)
            if (NewScore >= TargetScore):
```
Listing the two in one condition would fail the whole condition whenever the target is not reached, rolling back the `set` just made. The score would never build up. `set Map[Key]` has to be written in a failure context, but that does not mean it belongs with the other conditions ([failure](../../verse-language/failure.md)).

The message goes inside because it is shown only when the write succeeded.

#### Raise the flag before calling the end device
```verse
# fragment
                set Finished = true
                EndGameDevice.Activate(Player)
```
`Activate` has no effect specifier, so it cannot be called in a failure context. It is therefore not listed in a condition but called in the `then` part. With `Finished` set first, nothing that arrives after the call adds points ([end_game_device.Activate](../../verse-api/Fortnite/end_game_device/Activate.md)).

#### Remove a leaving player by rebuilding what stays
```verse
# fragment
        for (Key -> Value : Scores, Key <> Player):
            if (set Remaining[Key] = Value) {}
```
A player who left can no longer score, so keeping the entry would not change who wins. It is removed so that keys of absent players do not pile up on an island where people come and go. A single key cannot be deleted, so the condition picks who stays and the body copies them ([map](../../verse-language/map.md)).

### How to place it
1. Place this device in the level.
2. Place the trigger that represents scoring and assign it to `ScoreTrigger`.
3. Assign an End Game device to `EndGameDevice` and a HUD Message device to `MessageDevice`.
4. Set `TargetScore`.

### Variations
#### Score by eliminations
This fragment needs `using { /Fortnite.com/Characters }` and `using { /Fortnite.com/Game }`.
```verse
# fragment: add to the class and call SubscribeCharacters() after set Subscriptions in OnBegin (points for eliminations)
    SubscribeCharacters():void =
        for (Player : GetPlayspace().GetPlayers(), Character := Player.GetFortCharacter[]):
            set Subscriptions += array{Character.EliminatedEvent().Subscribe(OnEliminated)}

    OnEliminated(Result:elimination_result):void =
        if (Character := Result.EliminatingCharacter?, Character <> Result.EliminatedCharacter, Agent := Character.GetAgent[]):
            AddScore(Agent)
```
It subscribes to the characters present at the start. `GetFortCharacter[]` sits in the `for` condition, so a player with no character yet skips the body and the loop moves on. To include late joiners, subscribe only the new player on `PlayerAddedEvent`. Calling `SubscribeCharacters()` again would subscribe everyone else twice and give them 2 points each.

#### Team play
This fragment needs `using { /Fortnite.com/Teams }`.
```verse
# fragment: keep the score per team; replaces AddScore
    var TeamScores:[team]int = map{}

    AddScore(Agent:agent):void =
        if (not Finished?, Team := GetPlayspace().GetTeamCollection().GetTeam[Agent]):
            NewScore := (TeamScores[Team] or 0) + 1
            if (set TeamScores[Team] = NewScore) {}
            if (NewScore >= TargetScore):
                set Finished = true
                EndGameDevice.Activate(Agent)
```
Only the score key changes from player to team. At the top of `OnBegin`, also change the line that resets `Scores` to `set TeamScores = map{}`.

## Anti-patterns
- Assuming a character exists right after a player joins. See [player join and round lifecycle](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md).
- Expecting scores to carry over. `OnBegin` resets `Scores` and `Finished`, so remove the `Scores` line if you want to keep them between rounds.

Verification: the sample and fragments are type-checked on v44.10. Behavior in UEFN is unverified.

## Related
- [Cleaning up after players leave](../04_Gameplay_Platform/PlayerLeaveCleanup.md)
- [Start once enough players have joined](CountdownStart.md)
