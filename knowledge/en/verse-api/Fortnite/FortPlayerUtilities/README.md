# FortPlayerUtilities (module)

> Summary: A module of functions for respawning players, sending them to the lobby and checking who is spectating.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/FortPlayerUtilities`

## How to use it
This respawns whoever presses the button at a marker placed in the level.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/FortPlayerUtilities }
using { /Verse.org/Simulation }

restart_button_device := class(creative_device):
    @editable
    RestartButton:button_device = button_device{}

    # Marks the place to go back to
    @editable
    StartMarker:creative_prop = creative_prop{}

    var Subscription:?cancelable = false

    OnBegin<override>()<suspends>:void =
        set Subscription = option{RestartButton.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        if (Active := Subscription?):
            Active.Cancel()

    OnPressed(Agent:agent):void =
        Agent.Respawn(StartMarker.GetGlobalTransform())
```

`Respawn` works on living players as well as eliminated ones. A living player keeps the same character and moves to the given place (v44.10). It also resets their items and health, though, and sends a notice much like an elimination. To move someone without starting them over, use `TeleportTo[]` on [fort_character](../../Fortnite/fort_character/README.md).

## Behavior and notes
### Only the left-right direction is used
Of the rotation you pass to `Respawn`, only the yaw counts. Tilting the marker does not tilt the character.

### Who is spectating
`IsSpectator[]` and `GetSpectatedAgent[]` fail for someone who is not spectating. `GetSpectators()` returns an empty array when nobody is watching that player.

Do not count who is playing with `IsSpectator[]` alone. It has failed for people who joined late and started out as spectators ([joining and rounds](../../../uefn/04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)).

## Functions
| Function | Description |
| --- | --- |
| `Respawn` (extension) | Respawns the agent at a position and rotation, or at a `transform` |
| `SendToLobby` (extension) | Sends the player back to the lobby |
| `IsSpectator` (extension) | Succeeds while the agent is spectating |
| `GetSpectatedAgent` (extension) | Returns who the agent is watching. Fails if the agent is not watching anyone |
| `GetSpectators` (extension) | Returns everyone watching this agent |
| `GetPlayersSpectating` (extension) | Returns the `player`s watching this one |

## Related
- [fort_character](../../Fortnite/fort_character/README.md)
- [player_spawner_device](../../Fortnite/player_spawner_device/README.md)
- [Elimination, respawn, spectating and end conditions](../../../uefn/04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)
