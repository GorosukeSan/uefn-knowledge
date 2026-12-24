# fort_character.IsActive

> Summary: Succeeds while the character is in the world and not eliminated. Use it before touching the body after a delay, and to wait for a respawn.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Succeeds if this `fort_character` is in the world and has not been eliminated. Most fort_character actions will silently fail if this fails. Please test IsActive if you want to handle these failure cases rather than allow them to silently fail.
IsActive<public>()<transacts><decides>:void
```

## Getting the character is not enough
While a player is eliminated, `GetFortCharacter[]` still succeeds and `GetEntity[]` returns the old body left where it fell. Without `IsActive[]` in a zone or distance check, that body counts as someone inside.

Most operations on an eliminated character also fail without an error. If you need to know that a call would have no effect, put `IsActive[]` before it.

## Waiting for a respawn
This example waits for an elimination, then gives the weapon again after the respawn.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Gives the weapon again once an eliminated player has respawned
rearm_device := class(creative_device):
    @editable
    WeaponGranter:item_granter_device = item_granter_device{}

    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers()):
            spawn{RearmLoop(Player)}

    RearmLoop(Player:player)<suspends>:void =
        if (Character := Player.GetFortCharacter[]):
            race:
                AwaitLeave(Player)
                loop:
                    Character.EliminatedEvent().Await()
                    WaitForRespawn(Character)
                    WeaponGranter.GrantItem(Player)

    AwaitLeave(Player:player)<suspends>:void =
        loop:
            GetPlayspace().PlayerRemovedEvent().Await()
            if (not GetPlayspace().GetPlayers().Find[Player]):
                break

    # Returns when the player has respawned
    WaitForRespawn(Character:fort_character)<suspends>:void =
        # Wait a little so the body just eliminated is not checked
        Sleep(0.5)
        loop:
            if (Character.IsActive[]):
                break
            Sleep(0.1)
```

The `fort_character` is the same object after a respawn, so comparing it with the old one tells you nothing. Wait for `IsActive[]` to fail once and succeed again.

The loop runs in a `race` with `AwaitLeave`. Someone who leaves is no longer in `GetPlayers()`, and the waiting stops there. Without it, the loop for someone who left would stay behind, still waiting for an elimination. `Player.IsActive[]` is a different function with the same name, used before touching save data ([player](../../Verse/player/README.md)).

## Related
- [EliminatedEvent](EliminatedEvent.md)
- [Attaching things to a person (what happens on respawn)](../../../uefn/02_SceneGraphDesign/PlayerEntity.md)
