# Playspaces (GetPlayspaceForEntity)

> Summary: Gets the `fort_playspace`, which holds the players and teams of the current game, from a Scene Graph entity.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Playspaces`

## When to use it
`GetPlayspaceForEntity[]` is where a component starts when it needs to reach every player, notice someone joining, or look up teams. From the returned `fort_playspace` you go on to `GetPlayers()`, `PlayerAddedEvent()` and `GetTeamCollection()`.

Inside a `creative_device`, or anywhere you hold a reference to a device, use `GetPlayspace()` instead. It does not fail, so it needs no `if`.

## When it fails
It fails when the entity is not in the scene. In v44.00 it succeeded for an entity added to the scene and for the entity of a player's character, and failed for an entity that had been created but not added with `AddEntities`.

In a component, calling it on your own `Entity` is fine. For an entity created at runtime, call it after adding the entity to the scene.

## How to use it
This component logs how many players are present and counts again on every join and leave.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

player_count_component<public> := class<final_super>(component):
    var Subscriptions:[]cancelable = array{}

    OnSimulate<override>()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array:
                Playspace.PlayerAddedEvent().Subscribe(OnPlayersChanged)
                Playspace.PlayerRemovedEvent().Subscribe(OnPlayersChanged)
            ShowCount()

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnPlayersChanged(Player:player):void =
        ShowCount()

    ShowCount():void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            Print("Players: {Playspace.GetPlayers().Length}")
```

It subscribes and then calls `ShowCount()`, because `PlayerAddedEvent` does not fire for players who were already there. `GetPlayers()` covers those, and the event covers later arrivals. If you put a wait such as `Sleep` between the two, players who join during the wait are missed.

On an island with rounds, do not keep the `fort_playspace` in a variable across rounds. Get it again each time a round starts ([joining and rounds](../../../uefn/04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)).

## Declaration
```verse
# Returns an associated `fort_playspace` for this entity.  * Fails if this entity is not in the scene, and therefore not associated with a playspace.
(InEntity:entity).GetPlayspaceForEntity<native><public>()<transacts><decides>:fort_playspace
```

## Related
- [fort_playspace](../fort_playspace/README.md)
- [Game (GetFortRoundManager)](../Game/README.md)
