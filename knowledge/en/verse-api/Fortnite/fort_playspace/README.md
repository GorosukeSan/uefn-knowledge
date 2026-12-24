# fort_playspace

> Summary: Holds the list of people playing on the island right now, along with the join and leave events. Anything done "to everyone" starts by taking the players from here.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Playspaces`

## When to use it
Get it with `GetPlayspace()` inside a `creative_device`, or `Entity.GetPlayspaceForEntity[]` inside a component. The latter can fail, so use it in an `if`. You cannot create this type yourself.

Working with teams also starts here, from `GetTeamCollection()` ([fort_team_collection](../fort_team_collection/README.md)).

## How to use it
In this example the exit opens once everyone has pressed the ready button. It waits for people who join later and stops waiting for people who leave.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Removes the barrier at the exit once everyone has pressed the ready button
ready_check_device := class(creative_device):
    @editable
    ReadyButton:button_device = button_device{}

    @editable
    ExitBarrier:barrier_device = barrier_device{}

    # Everyone present, and whether they are ready
    var Members:[player]logic = map{}

    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        Playspace.PlayerAddedEvent().Subscribe(OnJoined)
        Playspace.PlayerRemovedEvent().Subscribe(OnLeft)
        ReadyButton.InteractedWithEvent.Subscribe(OnReady)
        for (Player : Playspace.GetPlayers()):
            OnJoined(Player)

    OnJoined(Player:player):void =
        if (not Members[Player], set Members[Player] = false) {}

    OnLeft(Leaver:player):void =
        if (not GetPlayspace().GetPlayers().Find[Leaver]):
            var Rest:[player]logic = map{}
            for (Player -> IsReady : Members, Player <> Leaver):
                if (set Rest[Player] = IsReady) {}
            set Members = Rest
            # Also opens when the last person being waited for leaves
            OpenIfAllReady()

    OnReady(Agent:agent):void =
        if (Player := player[Agent], set Members[Player] = true):
            OpenIfAllReady()

    OpenIfAllReady():void =
        Waiting := for (Player -> IsReady : Members, not IsReady?):
            Player
        if (Members.Length > 0, Waiting.Length = 0):
            ExitBarrier.Disable()
```

`PlayerAddedEvent` reports only people who arrive after you subscribe. Take those already present from `GetPlayers` and pass them to the same `OnJoined`. Keep the two next to each other: a `Sleep` in between would lose anyone who arrives during it.

`not Members[Player]` in `OnJoined` keeps a second call for the same person from erasing their ready state.

The check when someone leaves is easy to forget. If everyone else is ready, nobody will press the button again, so without the check in `OnLeft` the exit would stay closed.

## Behavior and notes
### GetPlayers and GetParticipants
`GetPlayers` returns human players only. To include AI characters, use `GetParticipants`. It returns `agent` values, so check with `player[Agent]` before doing anything specific to players.

`ParticipantAddedEvent` and `ParticipantRemovedEvent` likewise cover AI as well.

### Across rounds
On an island with rounds, get the playspace again and subscribe again at the start of each round, and `Cancel` the subscriptions of the previous one ([joining and rounds](../../../uefn/04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)).

## Declaration
```verse
# A nested container that scopes objects, style, gameplay rules, visuals, etc. All objects and players in an experience will belong to a fort_playspace. There is typically one `fort_playspace` for an entire experience, though this may change in the future as the platform evolves.
# 
# To access the `fort_playspace` for a `creative_device` use `creative_device.GetPlayspace`.
fort_playspace<native><public> := interface<epic_internal>:
    # Get all human `player`s that are in the current `fort_playspace`.
    GetPlayers<public>()<transacts>:[]player

    # Get the `fort_team_collection` for the current `fort_playspace`.
    GetTeamCollection<public>()<transacts>:fort_team_collection

    # Signaled when a human `player` joins the `fort_playspace`. Returns a subscribable with a payload of the`player` that entered the `fort_playspace`.
    PlayerAddedEvent<public>():listenable(player)

    # Signaled when a human `player` leaves the `fort_playspace`. Returns a subscribable with a payload of the`player` that left the `fort_playspace`.
    PlayerRemovedEvent<public>():listenable(player)

    # Get all `agent`s that are participating in the current `fort_playspace` experience. Participants might be human players (of `player` type) or AI-controlled characters (of `agent` type) that are registered and affecting the participant's count.
    GetParticipants<public>()<transacts>:[]agent

    # Signaled when a participant `agent` joins the `fort_playspace`. Returns a subscribable with a payload of the`agent` that entered the `fort_playspace`.
    ParticipantAddedEvent<public>():listenable(agent)

    # Signaled when a participant `agent` leaves the `fort_playspace`. Returns a subscribable with a payload of the`agent` that left the `fort_playspace`.
    ParticipantRemovedEvent<public>():listenable(agent)
```

## Functions
| Function | Description |
| --- | --- |
| `GetPlayers` | Returns every human player present. |
| `GetTeamCollection` | Returns the [fort_team_collection](../fort_team_collection/README.md) used to work with teams. |
| `PlayerAddedEvent` | Signaled when a player joins. Not sent for people already present. |
| [PlayerRemovedEvent](PlayerRemovedEvent.md) | Signaled when a player leaves. |
| `GetParticipants` | Returns every participant, including AI characters. |
| `ParticipantAddedEvent` | Signaled when a participant joins, including AI. |
| `ParticipantRemovedEvent` | Signaled when a participant leaves, including AI. |
| `GetHUDController` (extension) | Returns the [fort_hud_controller](../fort_hud_controller/README.md) that controls the standard HUD. |

## Related
- [Joining and rounds](../../../uefn/04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)
- [Cleaning up after a player leaves](../../../uefn/04_Gameplay_Platform/PlayerLeaveCleanup.md)
- [player](../../Verse/player/README.md)
