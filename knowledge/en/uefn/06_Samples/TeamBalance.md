# Split players into teams of equal size

> Summary: Use this to shuffle everyone into even teams at the start and to put each late joiner on the smaller team.
> Applies to: UEFN v44.10

## Problem / Background
Splitting evenly once is not enough. People join and leave afterwards, and a head count kept in your own variable drifts as soon as one of those changes is missed.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Teams }
using { /Verse.org/Random }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Place one in the scene
team_balance_component<public> := class<final_super>(component):
    # How many teams to use. No more than the island settings allow
    @editable
    TeamCount<public>:int = 2

    var Subscriptions<private>:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array{Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)}
            ShuffleTeams()

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    # Shuffle everyone present and deal them out again. May also be called between rounds
    ShuffleTeams<public>():void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            Collection := Playspace.GetTeamCollection()
            GameTeams := GetGameTeams(Collection)
            Order := Shuffle(Playspace.GetPlayers())
            for:
                Index -> Player : Order
                TeamIndex := Mod[Index, GameTeams.Length]
                Team := GameTeams[TeamIndex]
            do:
                if (Collection.AddToTeam[Player, Team]) {}

    # A late joiner goes to the smallest team
    OnPlayerAdded<private>(Player:player):void =
        if:
            Playspace := Entity.GetPlayspaceForEntity[]
            Team := FindSmallestTeam[Playspace, Player]
            Playspace.GetTeamCollection().AddToTeam[Player, Team]
        then:
            Print("Joined the smaller team")

    # Ignored is not counted. Fails if there is no team at all
    FindSmallestTeam<private>(Playspace:fort_playspace, Ignored:player)<transacts><decides>:team =
        GameTeams := GetGameTeams(Playspace.GetTeamCollection())
        var Smallest:team = GameTeams[0]
        var SmallestCount:int = CountMembers(Playspace, Smallest, Ignored)
        for:
            Team : GameTeams
            Count := CountMembers(Playspace, Team, Ignored)
            Count < SmallestCount
        do:
            set Smallest = Team
            set SmallestCount = Count
        Smallest

    CountMembers<private>(Playspace:fort_playspace, Team:team, Ignored:player)<transacts>:int =
        Collection := Playspace.GetTeamCollection()
        Members := for (Player : Playspace.GetPlayers(), Player <> Ignored, Collection.IsOnTeam[Player, Team]):
            Player
        Members.Length

    # The first TeamCount teams
    GetGameTeams<private>(Collection:fort_team_collection)<transacts>:[]team =
        for (Index -> Team : Collection.GetTeams(), Index < TeamCount):
            Team
```

### How it flows
1. At the start, subscribe to the join event and immediately split everyone present with `ShuffleTeams`.
2. `ShuffleTeams` shuffles the players and deals them to the teams one at a time, like cards.
3. When someone joins later, count each team and put that player on the smallest one.

The two cases are split differently on purpose. At the start everyone may be moved, so dealing always leaves a difference of one player at most. Later on you do not want to move people who are playing, so only the newcomer's team is chosen.

### Explanation
#### Count every time instead of remembering
```verse
        Members := for (Player : Playspace.GetPlayers(), Player <> Ignored, Collection.IsOnTeam[Player, Team]):
            Player
        Members.Length
```
A count kept in your own variable has to be updated on every leave and on every team change made by another mechanic. Miss one and it stays wrong. The team collection already knows who belongs where, so asking it when needed removes the need to subscribe to the leave event.

`for` returns an array, and players rejected by the clause are not in it, so its length is the head count. If the test moved into an `if` in the body, rejected players would still produce an element and the length would always be everyone ([for](../../verse-language/for.md)).

Because the count starts from `GetPlayers()`, AI participants are not included.

#### Do not count the newcomer
```verse
            Team := FindSmallestTeam[Playspace, Player]
```
The island settings may already have put a late joiner on a team. Counting that player would make the team look one larger and change the choice. Excluding them as `Ignored` gives the same result either way.

#### Find the smallest team
```verse
        for:
            Team : GameTeams
            Count := CountMembers(Playspace, Team, Ignored)
            Count < SmallestCount
        do:
            set Smallest = Team
            set SmallestCount = Count
```
The candidate is replaced only when a smaller team is found. Nothing happens for the others, so the comparison sits in the `for` clause. The clause is evaluated again for each element, so it sees the `SmallestCount` written by an earlier pass.

Since the comparison is `<`, a tie keeps the team with the lower index.

#### Deal in turn with the remainder
```verse
                TeamIndex := Mod[Index, GameTeams.Length]
```
With two teams, `Index` going 0, 1, 2, 3 gives 0, 1, 0, 1. `Mod` fails when dividing by zero, so with no usable team the clause fails and nobody is moved.

The players are shuffled first; without that, the order of `GetPlayers()` alone would decide who plays with whom.

#### Do not test `AddToTeam` with `not`
```verse
                if (Collection.AddToTeam[Player, Team]) {}
```
`AddToTeam` can fail, so it is called in an `if` condition. Writing `if (not Collection.AddToTeam[…])` to report only failures is a mistake: a change that succeeds inside `not` is rolled back, so the team never changes ([not](../../verse-language/not.md)).

It fails when the team does not belong to that `fort_team_collection`. Here the team comes from the same `Collection`, so the body is an empty `{}`.

#### Put the three late-join steps in one if
```verse
        if:
            Playspace := Entity.GetPlayspaceForEntity[]
            Team := FindSmallestTeam[Playspace, Player]
            Playspace.GetTeamCollection().AddToTeam[Player, Team]
        then:
```
Whichever one fails, the outcome is the same (the team is not changed), so they are listed flat. `AddToTeam` comes last, so no later condition can fail and roll it back.

### How to place it
1. In the island settings, set the number of teams to `TeamCount` or more.
2. Place one entity in the scene and add `team_balance_component`.
3. Set `TeamCount`. That many teams are used, from the front of `GetTeams()`.

### Variations
#### Reshuffle every round
Add `using { /Fortnite.com/Game }`, remove `ShuffleTeams()` from `OnBeginSimulation`, and subscribe to the round start instead.

```verse
        # Add after the if in OnBeginSimulation
        if (Manager := Entity.GetFortRoundManager[]):
            set Subscriptions += array{Manager.SubscribeRoundStarted(OnRoundStarted)}

    OnRoundStarted<private>()<suspends>:void =
        ShuffleTeams()
```
If a round is already running, `SubscribeRoundStarted` calls the handler right away, so the first split needs no separate call.

#### Move one player when someone leaves
The original code lets the next joiner fill the gap. To fix it without waiting, subscribe to the leave event too.

```verse
            # Replaces the subscription in OnBeginSimulation
            set Subscriptions = array:
                Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)
                Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)

    OnPlayerRemoved<private>(Leaving:player):void =
        if:
            Playspace := Entity.GetPlayspaceForEntity[]
            Smallest := FindSmallestTeam[Playspace, Leaving]
            Mover := FindMover[Playspace, Smallest, Leaving]
            Playspace.GetTeamCollection().AddToTeam[Mover, Smallest]
        then:
            Print("Moved one player from a larger team")

    # Picks one player on a team at least 2 larger than Smallest
    FindMover<private>(Playspace:fort_playspace, Smallest:team, Leaving:player)<transacts><decides>:player =
        Limit := CountMembers(Playspace, Smallest, Leaving) + 2
        Movers := for:
            Player : Playspace.GetPlayers()
            Player <> Leaving
            Team := Playspace.GetTeamCollection().GetTeam[Player]
            CountMembers(Playspace, Team, Leaving) >= Limit
        do:
            Player
        Movers[0]
```
Moving someone when the difference is one only swaps which team is larger, so the condition asks for two or more. If nobody qualifies, `Movers[0]` fails and nothing happens.

Changing teams in the middle of play is confusing for the player who is moved. Use this only when an uneven head count decides the match.

## Anti-patterns
- Mixing up team numbers. `GetTeams()` is indexed from 0, while the team numbers shown on screen start at 1 ([Using teams as places and isolation units](../04_Gameplay_Platform/TeamsAsIsolationZones.md)).
- Changing teams from several mechanics. The last change wins, so keep it in one place.
- Using this to separate audio or effects per area. For that, pick teams by number instead of head count, as in [Using teams as places and isolation units](../04_Gameplay_Platform/TeamsAsIsolationZones.md).

Teams are assigned to an `agent`, not a character. This sample contains no handling for respawns.

## Related
- [A team captures the zone it holds](CaptureZone.md)
- [Player join and round lifecycle](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)
- [fort_team_collection](../../verse-api/Fortnite/fort_team_collection/README.md)
