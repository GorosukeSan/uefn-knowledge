# A tag game where a touch passes the role

> Summary: Use this for a game of tag in which whoever gets touched becomes the next tagger. If the tagger leaves, a new one is picked from the remaining players.
> Applies to: UEFN v44.10

## Problem / Background
Right after a tag the two players are still next to each other, so the role would bounce straight back. And if the tagger leaves the island, the game stops unless somebody else takes over.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Random }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Place one in the scene
tag_game_component<public> := class<final_super>(component):
    # Distance that counts as a touch (cm)
    @editable
    TouchDistance<public>:float = 150.0

    # Seconds after a change before anyone can be caught again
    @editable
    GraceSeconds<public>:float = 3.0

    # Seconds between touch checks
    @editable
    CheckSeconds<public>:float = 0.1

    var CurrentTagger<private>:?player = false
    TaggerChangedSignal<private>:event(player) = event(player){}

    # Announces the new tagger. Build text and sounds on this
    TaggerChangedEvent<public>():listenable(player) =
        TaggerChangedSignal

    OnSimulate<override>()<suspends>:void =
        PlayTag()

    PlayTag<private>()<suspends>:void =
        loop:
            # A negative value would loop without waiting, so 0 is the lower limit
            Sleep(Max(CheckSeconds, 0.0))
            if (Playspace := Entity.GetPlayspaceForEntity[]):
                Players := Playspace.GetPlayers()
                if (Tagger := CurrentTagger?, Players.Find[Tagger]):
                    if (Caught := FindTouched[Tagger, Players]):
                        ChangeTagger(Caught)
                else if (Next := PickRandom[Players]):
                    # No tagger yet, or the tagger left
                    ChangeTagger(Next)

    # Change the tagger and give everyone time to run
    ChangeTagger<private>(Next:player)<suspends>:void =
        set CurrentTagger = option{Next}
        TaggerChangedSignal.Signal(Next)
        Print("The tagger changed")
        Sleep(GraceSeconds)

    # The player nearest to the tagger. Fails if nobody is within reach
    FindTouched<private>(Tagger:player, Players:[]player)<transacts><decides>:player =
        TaggerSpot := GetSpot[Tagger]
        var Nearest:?player = false
        var NearestDistance:float = TouchDistance
        for:
            Player : Players
            Player <> Tagger
            Spot := GetSpot[Player]
            Gap := Distance(TaggerSpot, Spot)
            Gap <= NearestDistance
        do:
            set Nearest = option{Player}
            set NearestDistance = Gap
        Nearest?

    # Position of the active body. Fails while eliminated
    GetSpot<private>(Player:player)<transacts><decides>:vector3 =
        Character := Player.GetFortCharacter[]
        Character.IsActive[]
        Character.GetEntity[].GetGlobalTransform().Translation

    PickRandom<private>(Players:[]player)<transacts><decides>:player =
        Players[GetRandomInt(0, Players.Length - 1)]
```

### How it flows
1. At a fixed interval, get the list of players who are here now.
2. If there is no tagger yet, or the tagger is not in the list, pick a random player.
3. If there is a tagger, look for players within `TouchDistance` and make the nearest one the next tagger.
4. When the tagger changes, announce it with `TaggerChangedEvent`, wait `GraceSeconds`, and go back to step 1.

`ChangeTagger` is the only place that sets the tagger. The first tagger, a caught player, and the replacement for a tagger who left all go through it, so none of them can miss the announcement or the wait.

### Explanation
#### Decide a touch by distance
```verse
            Gap := Distance(TaggerSpot, Spot)
            Gap <= NearestDistance
```
The positions of two character entities are compared, and close enough counts as a touch. You could attach a collision mesh to the tagger instead, but a respawn gives the player a different body entity, so it would have to be attached again each time ([Attaching things to a player](../02_SceneGraphDesign/PlayerEntity.md)). With a distance, you only fetch the current body on every check.

`NearestDistance` starts at `TouchDistance` and shrinks whenever a closer player is found. One comparison covers both "within reach" and "closest so far". Even when two players are within reach, only the closer one becomes the tagger.

A player behind a wall also counts if the distance is short enough. On maps with thin walls, use a smaller `TouchDistance`.

#### Drop eliminated players where the position is read
```verse
        Character := Player.GetFortCharacter[]
        Character.IsActive[]
        Character.GetEntity[].GetGlobalTransform().Translation
```
While a player is eliminated, `GetFortCharacter[]` and `GetEntity[]` still succeed and return the old body. Without `IsActive[]`, touching the place where someone fell would pass the role.

The same function serves both sides. For an eliminated runner, the `for` clause fails and only that player is skipped. For an eliminated tagger, the `TaggerSpot` line fails the whole `FindTouched`, so nobody is caught. The tagger is remembered as a `player`, so the role stays with them after the respawn.

#### Keep the outer and inner if apart
```verse
                if (Tagger := CurrentTagger?, Players.Find[Tagger]):
                    if (Caught := FindTouched[Tagger, Players]):
                        ChangeTagger(Caught)
                else if (Next := PickRandom[Players]):
```
The outer `if` asks whether the tagger is still here, the inner one whether they touched somebody. With all three in one condition, simply not touching anyone would fall through to `else if` and pick a random tagger on every check. The reason for failing decides what to do next, so they are nested ([if](../../verse-language/if.md)).

The two outer tests are combined because either failure means the same thing: pick a new tagger. That one line handles both the start of the game and a tagger who left. No join or leave events are needed, because the list is fetched again every time.

#### Make the grace period by waiting
```verse
        Sleep(GraceSeconds)
```
Waiting at the end of `ChangeTagger` also holds the `loop` that called it, so nobody can be caught meanwhile. There is no "currently safe" flag that someone could forget to clear.

If the tagger leaves during this wait, a new one is picked on the first check after it.

#### Announce the change and leave the display to others
```verse
    TaggerChangedEvent<public>():listenable(player) =
        TaggerChangedSignal
```
Exposing the `event` itself would let outside code call `Signal`. Returned as a `listenable`, it can only be received. Text and sounds can be added without touching this component.

### How to place it
1. Place one entity anywhere in the scene and add `tag_game_component`.
2. Set `TouchDistance`, `GraceSeconds` and `CheckSeconds`.
3. As it stands, the only sign of a change is a log line. Add the next variation so that players know who the tagger is.

### Variations
#### Tell the new tagger
Add `using { /Fortnite.com/Devices }` and put this component on the same entity. Assign a HUD Message device to `MessageDevice`.

```verse
# Attach to the same entity as tag_game_component
tagger_notice_component<public> := class<final_super>(component):
    @editable
    MessageDevice<public>:hud_message_device

    var Subscriptions<private>:[]cancelable = array{}

    TaggerText<localizes><private>:message = "You are it"

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Game := Entity.GetComponent[tag_game_component]):
            set Subscriptions = array{Game.TaggerChangedEvent().Subscribe(OnTaggerChanged)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnTaggerChanged<private>(Tagger:player):void =
        MessageDevice.Show(Tagger, TaggerText, ?DisplayTime := 3.0)
```
To let everyone else see the tagger, you can put a light above their head. Anything attached to the body is lost on respawn, so start from the sample in [Attaching things to a player](../02_SceneGraphDesign/PlayerEntity.md), which attaches it again.

#### The tagger loses when time runs out
Replace `OnSimulate` and add the rest.

```verse
    @editable
    GameSeconds<public>:float = 120.0

    GameEndedSignal<private>:event(player) = event(player){}

    # Announces who was the tagger when time ran out
    GameEndedEvent<public>():listenable(player) =
        GameEndedSignal

    OnSimulate<override>()<suspends>:void =
        PlayTimedTag()
        if (Loser := CurrentTagger?, Loser.IsActive[]):
            GameEndedSignal.Signal(Loser)

    # Whichever finishes first stops the other
    PlayTimedTag<private>()<suspends>:void =
        race:
            PlayTag()
            Sleep(GameSeconds)
```
`PlayTag` never finishes by itself, so `Sleep` always wins. The losing `PlayTag` is stopped even in the middle of a grace period ([race](../../verse-language/race.md)). If the tagger left and time ran out before a new one was picked, `Loser.IsActive[]` fails and nobody loses.

#### Protect only the previous tagger
In the original code nobody can be caught right after a change. To block only the tag-back and leave everyone else catchable, store who is protected and until when instead of waiting.

```verse
    var PreviousTagger<private>:?player = false
    var ProtectedUntil<private>:float = 0.0

    # Replaces the original; no Sleep and no <suspends>
    ChangeTagger<private>(Next:player):void =
        set PreviousTagger = CurrentTagger
        set ProtectedUntil = GetSimulationElapsedTime() + GraceSeconds
        set CurrentTagger = option{Next}
        TaggerChangedSignal.Signal(Next)
        Print("The tagger changed")

    # In FindTouched, add not IsProtected[Player] after Player <> Tagger
    IsProtected<private>(Player:player)<transacts><decides>:void =
        PreviousTagger? = Player
        GetSimulationElapsedTime() < ProtectedUntil
```
In a crowd the role then passes on quickly from player to player. Keep the original form if you want everyone to get time to run.

#### Run only during a round
Add `using { /Fortnite.com/Game }` and replace `OnSimulate`.

```verse
    var Subscriptions<private>:[]cancelable = array{}

    OnSimulate<override>()<suspends>:void =
        if (Manager := Entity.GetFortRoundManager[]):
            set Subscriptions = array{Manager.SubscribeRoundStarted(PlayRound)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    # Every round starts by picking a tagger
    PlayRound<private>()<suspends>:void =
        set CurrentTagger = false
        PlayTag()
```
A function passed to `SubscribeRoundStarted` is stopped when the round ends, so the `loop` needs no exit condition of its own.

## Anti-patterns
- Starting with one player. That player becomes the tagger and has nobody to catch. To wait for enough players, combine this with [Start with a countdown once enough players have joined](CountdownStart.md).
- Making `CheckSeconds` long. Players who pass each other between two checks are missed.
- Ignoring spectators. `GetPlayers()` includes players who joined as spectators; a spectating player has no character, so if one is picked nobody gets caught. On islands with spectators, narrow `Players` down to those who are playing ([Player join and round-boundary lifecycle](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md), section 11).

A late joiner becomes a runner from the next check on.

## Related
- [Attaching things to a player](../02_SceneGraphDesign/PlayerEntity.md)
- [Distance](../../verse-api/Verse/SpatialMath/README.md)
- [Volume and zone design](../02_SceneGraphDesign/VolumeZoneDesign.md)
