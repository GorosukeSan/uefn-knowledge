# Bonus points for an elimination streak

> Summary: Use this for a streak bonus that grows with each elimination and returns to zero when the player is eliminated. Elimination events keep arriving after a respawn.
> Applies to: UEFN v44.10

## Problem / Background
A respawn gives the player a new body, which raises the question of whether to subscribe again. Subscribing on every respawn counts one elimination twice; subscribing only once on join misses players whose character was not ready yet.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Game }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# What is announced when a streak grows
streak_result<public> := struct:
    Player<public>:player
    Count<public>:int
    Points<public>:int

# Streak and subscription of one player
player_streak := class:
    Owner:elimination_streak_component
    Player:player
    var Count:int = 0
    var Character:?fort_character = false
    var Subscription:?cancelable = false

    # Keep the subscription while the fort_character is the same
    Watch(NewCharacter:fort_character):void =
        if (not Character? = NewCharacter):
            Stop()
            set Character = option{NewCharacter}
            NewSubscription := NewCharacter.EliminatedEvent().Subscribe(OnEliminated)
            set Subscription = option{NewSubscription}

    Stop():void =
        if (Active := Subscription?):
            Active.Cancel()
        set Subscription = false
        set Character = false

    OnEliminated(Result:elimination_result):void =
        set Count = 0
        Owner.CreditEliminator(Player, Result)

# Place one in the scene
elimination_streak_component<public> := class<final_super>(component):
    # Points for one elimination
    @editable
    BasePoints<public>:int = 100

    # Points added for each further step of the streak
    @editable
    BonusPerStep<public>:int = 50

    # Maximum number of bonus steps
    @editable
    MaxBonusSteps<public>:int = 5

    # Seconds between checks for joins, leaves and changed characters
    @editable
    CheckSeconds<public>:float = 0.5

    var Streaks<private>:[player]player_streak = map{}
    StreakSignal<private>:event(streak_result) = event(streak_result){}

    # Announces every step of a streak. Build scores and text on this
    StreakEvent<public>():listenable(streak_result) =
        StreakSignal

    OnSimulate<override>()<suspends>:void =
        loop:
            if (Playspace := Entity.GetPlayspaceForEntity[]):
                Refresh(Playspace.GetPlayers())
            # A negative value would loop without waiting, so 0 is the lower limit
            Sleep(Max(CheckSeconds, 0.0))

    OnEndSimulation<override>():void =
        for (Streak : Streaks):
            Streak.Stop()
        set Streaks = map{}
        (super:)OnEndSimulation()

    # Keep only players present now, and subscribe once a character is available
    Refresh<private>(Players:[]player):void =
        var Next:[player]player_streak = map{}
        for (Player : Players):
            Streak := Streaks[Player] or player_streak{Owner := Self, Player := Player}
            if (Character := Player.GetFortCharacter[]):
                Streak.Watch(Character)
            if (set Next[Player] = Streak) {}
        for (Player -> Streak : Streaks, not Next[Player]):
            Streak.Stop()
        set Streaks = Next

    # Called by the player_streak of the eliminated player. Extends the streak of whoever did it
    CreditEliminator<internal>(Fallen:player, Result:elimination_result):void =
        if:
            Eliminator := Result.EliminatingCharacter?
            Scorer := player[Eliminator.GetAgent[]]
            Scorer <> Fallen
        then:
            AddStreak(Scorer)

    AddStreak<private>(Scorer:player):void =
        if (Streak := Streaks[Scorer]):
            set Streak.Count += 1
            Points := GetPoints(Streak.Count)
            Print("Streak {Streak.Count}: {Points} points")
            StreakSignal.Signal(streak_result{Player := Scorer, Count := Streak.Count, Points := Points})

    GetPoints<private>(Count:int):int =
        BasePoints + Min(Count - 1, MaxBonusSteps) * BonusPerStep
```

### How it flows
1. At a fixed interval, look at who is here and keep one `player_streak` per player.
2. Subscribe to `EliminatedEvent` as soon as a player's character is available.
3. When someone is eliminated, reset their streak to zero.
4. If a player did it, extend that player's streak by one, work out the points, and announce them with `StreakEvent`.

The code does not wait on the side of the player who scores. `EliminatedEvent` arrives on the character who was eliminated, and its payload says who did it. One notification resets one player and extends the other.

### Explanation
#### The subscription survives a respawn
```verse
        if (not Character? = NewCharacter):
            Stop()
            set Character = option{NewCharacter}
```
After a respawn the character's entity is a different one, but the `fort_character` stays the same and the `EliminatedEvent` subscription continues ([Attaching things to a player](../02_SceneGraphDesign/PlayerEntity.md)). Subscribing again on every respawn would therefore deliver one elimination twice.

So nothing happens while the `fort_character` is the same. If a different one comes back, `Stop` cancels the old subscription before the new one is made. Either way there is exactly one subscription per player.

Before the first subscription, `Character?` fails, so the `not` succeeds and the code goes on to subscribe.

#### Pick up a character that was not ready
```verse
            if (Character := Player.GetFortCharacter[]):
                Streak.Watch(Character)
```
Right after joining, a player's character may not be available yet. If you subscribed only once, on the join event, anyone who failed there would never be counted. With a regular check, they are subscribed on the first check after the character appears.

This `if` is not merged into the `for` clause, because players without a character must still be kept in `Next`. In the clause, a failure would skip the whole body, and a player whose character happened to be unavailable would lose their streak.

#### Cancel before dropping a leaver
```verse
        for (Player -> Streak : Streaks, not Next[Player]):
            Streak.Stop()
        set Streaks = Next
```
`Next` is a new map with only the players present now. Whoever is in the old map but not in `Next` has left. Removing the row alone would leave the subscription behind, so `Stop` is called first.

#### Let the receiver know whose event it is
```verse
    OnEliminated(Result:elimination_result):void =
        set Count = 0
        Owner.CreditEliminator(Player, Result)
```
The subscribed method belongs to one `player_streak` per player, so its own `Player` tells who was eliminated. Keeping the count, the subscription and the watched character in one class also avoids three maps that have to stay in step.

#### List the scoring conditions in one if
```verse
        if:
            Eliminator := Result.EliminatingCharacter?
            Scorer := player[Eliminator.GetAgent[]]
            Scorer <> Fallen
        then:
```
`EliminatingCharacter` is `false` when the elimination came from something like environmental damage. The second line drops AI characters, and the third drops players eliminated by their own damage. All of them mean "no points", so they are combined.

The reset, `set Count = 0`, is outside this condition. A fall ends the streak too.

#### Cap the bonus
```verse
        BasePoints + Min(Count - 1, MaxBonusSteps) * BonusPerStep
```
With the default values the points go 100, 150, 200 and stay at 350 from the sixth elimination on. Without a cap, a single strong player could build a lead nobody can close.

### How to place it
1. Place one entity anywhere in the scene and add `elimination_streak_component`.
2. Set `BasePoints`, `BonusPerStep` and `MaxBonusSteps`.
3. The sample does not add up a total. Subscribe to `StreakEvent` and add `Points` to your score.

### Variations
#### Show the streak to the player
Add `using { /Fortnite.com/Devices }` and put this component on the same entity. Assign a HUD Message device to `MessageDevice`.

```verse
# Attach to the same entity as elimination_streak_component
streak_notice_component<public> := class<final_super>(component):
    @editable
    MessageDevice<public>:hud_message_device

    var Subscriptions<private>:[]cancelable = array{}

    StreakText<localizes><private>(Count:int, Points:int):message = "{Count} in a row +{Points}"

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Streak := Entity.GetComponent[elimination_streak_component]):
            set Subscriptions = array{Streak.StreakEvent().Subscribe(OnStreak)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnStreak<private>(Result:streak_result):void =
        MessageDevice.Show(Result.Player, StreakText(Result.Count, Result.Points), ?DisplayTime := 2.0)
```
A running total has the same shape: in `OnStreak`, add `Result.Points` to the score of `Result.Player`.

#### Break the streak after a gap
For a rule such as "within 10 seconds of the last one", remember when the last elimination happened.

```verse
    # Add to player_streak
    var LastTime:float = 0.0

    # Start again from 1 if the last elimination was too long ago
    Extend(ChainSeconds:float):void =
        Now := GetSimulationElapsedTime()
        if (Now - LastTime > ChainSeconds):
            set Count = 0
        set Count += 1
        set LastTime = Now

    # Add to elimination_streak_component
    @editable
    ChainSeconds<public>:float = 10.0

    # In AddStreak, replaces set Streak.Count += 1
            Streak.Extend(ChainSeconds)
```
The gap is checked at the next elimination instead of resetting the moment time runs out, so no timer has to run per player.

#### Ignore eliminated teammates
Add `using { /Fortnite.com/Teams }` and one more line to the condition in `CreditEliminator`.

```verse
            # Add after Scorer <> Fallen
            not IsSameTeam[Scorer, Fallen]

    IsSameTeam<private>(A:player, B:player)<transacts><decides>:void =
        Teams := Entity.GetPlayspaceForEntity[].GetTeamCollection()
        Teams.GetTeam[A] = Teams.GetTeam[B]
```

#### Reset every round
```verse
    # Resets every streak. Call it between rounds
    ResetAll<public>():void =
        for (Streak : Streaks):
            set Streak.Count = 0
```
For how to receive the start of a round, see [Player join and round-boundary lifecycle](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md).

## Anti-patterns
- Changing classes in the middle of play. Class changes and manual respawns can arrive as eliminations, which ends the streak ([Elimination, respawn, spectating and end conditions](../04_Gameplay_Platform/EliminationRespawnAndEndCondition.md), section 8).
- Expecting both players of a mutual elimination to end at zero. The one who falls first is reset and then extended by one, so they keep a 1.
- Expecting NPCs to count. Only eliminated players do. To include NPCs, subscribe to the spawner's `EliminatedEvent` as in [Spawn enemies in waves and advance when a wave is cleared](WaveSpawner.md).

Once a player's character is available, it can take `CheckSeconds` until the subscription starts, and an elimination in that gap is not counted. If the winner should be the first to reach a set score rather than the one with the longest streak, use [First player to reach the target score wins](RoundScore.md).

## Related
- [Elimination, respawn, spectating and end conditions](../04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)
- [EliminatedEvent](../../verse-api/Fortnite/fort_character/EliminatedEvent.md)
- [Subscription lifetime](../01_VerseLanguage/SubscriptionLifecycle.md)
