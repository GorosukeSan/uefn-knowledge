# Characters.GetFortCharacter

> Summary: Returns the character (`fort_character`) an `agent` controls. It is the entry point for anything done to the body: health, position, movement, stasis.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## When to use it
A `player` or `agent` says who it is, and `fort_character` is that person's body. Call this before dealing damage, teleporting or checking whether someone is crouching. NPCs are agents too, so the same code works for them.

Store the `player` or `agent`, and get the body again each time you need it.

## When it fails
It fails for an `agent` that has no character. You mostly meet this right after a player joins: called immediately in a `PlayerAddedEvent` handler, the body may not exist yet. Right after a respawn, too, it may not be ready to use.

Between elimination and respawn it did not fail in v44.10. The old body is returned, so also check `IsActive[]` when you only want players who can act.

(v44.10)

| State | `GetFortCharacter[]` | `IsActive[]` |
| --- | --- | --- |
| Able to act | Succeeds | Succeeds |
| Eliminated, until the respawn (about 3.5 to 3.8 seconds) | Succeeds (old body) | Fails |

What to do on failure depends on the case. When you scan everyone, such as for an area attack, put the call in the `for` conditions and skip those who fail. When the action must reach the player, such as moving them to a start point, wait as in the next example.

## How to use it
This component waits until a joining player's character can act, then moves it to where this entity is.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

start_point_component<public> := class<final_super>(component):

    # How long to wait for the character (seconds)
    @editable
    MaxWaitSeconds:float = 10.0

    var Subscriptions:[]cancelable = array{}

    OnSimulate<override>()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array{Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)}
            for (Player : Playspace.GetPlayers()):
                OnPlayerAdded(Player)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnPlayerAdded(Player:player):void =
        spawn{MoveToStart(Player)}

    MoveToStart(Player:player)<suspends>:void =
        Start := Entity.GetGlobalTransform()
        MaybeCharacter := WaitForCharacter(Player)
        Moved := logic:
            Character := MaybeCharacter?
            Character.TeleportTo[Start.Translation, Start.Rotation]
        if (not Moved?):
            Print("Could not move the player to the start point")

    # Waits for a character that can act. Returns false on timeout
    WaitForCharacter(Player:player)<suspends>:?fort_character =
        Deadline := GetSimulationElapsedTime() + MaxWaitSeconds
        loop:
            if (Character := Player.GetFortCharacter[], Character.IsActive[]):
                return option{Character}
            if (GetSimulationElapsedTime() >= Deadline):
                return false
            Sleep(0.1)
```

The wait has a time limit. The body of a player who left never appears, so without a limit the loop would run forever.

## Behavior and notes
- The `fort_character` you get after a respawn is the same object. Subscriptions such as `EliminatedEvent` keep working.
- The entity returned by `GetEntity[]` is replaced on every respawn. Components and child entities attached to the body must be attached again ([the player's entities](../../../uefn/02_SceneGraphDesign/PlayerEntity.md)).

## Declaration
```verse
# Returns the `fort_character` for `InAgent`. Fails if `InAgent` is not a `fort_character`.
(InAgent:agent).GetFortCharacter<native><public>()<transacts><decides>:fort_character
```

## Related
- [fort_character](../fort_character/README.md)
- [fort_character.GetEntity](../fort_character/GetEntity.md)
- [Teleport and stasis](../../../uefn/04_Gameplay_Platform/TeleportAndStasis.md)
