# Attaching things to a player

> Summary: For when you add a component or child entity to a player and nothing happens, or what you attached disappears after respawn.
> Applies to: UEFN v44.10

## Problem / Background
A `player` (`agent`) is an entity, but as of v44.10 components and child entities do not attach to it. No error is raised; the call is just ignored. Only tags work.

## Solution

### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Attach to an entity in the scene. Keeps a light above every player's head
head_lamp_component<public> := class<final_super>(component):
    @editable
    HeightCentimeters:float = 150.0

    @editable
    CheckSeconds:float = 0.25

    var Lamps:[player]entity = map{}

    OnSimulate<override>()<suspends>:void =
        loop:
            Refresh()
            Sleep(CheckSeconds)

    OnEndSimulation<override>():void =
        for (Lamp : Lamps):
            Lamp.RemoveFromParent()
        set Lamps = map{}
        (super:)OnEndSimulation()

    Refresh():void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            var Next:[player]entity = map{}
            for (Player : Playspace.GetPlayers()):
                RefreshPlayer(Player)
                if (Lamp := Lamps[Player], set Next[Player] = Lamp):
            # Remove the lamps of players who left
            for (Player -> Lamp : Lamps, not Next[Player]):
                Lamp.RemoveFromParent()
            set Lamps = Next

    # Attaches a lamp if the current body has none. Does nothing while the player is down
    RefreshPlayer(Player:player):void =
        if:
            Character := Player.GetFortCharacter[]
            Character.IsActive[]
            Body := Character.GetEntity[]
            not HasLampOn[Player, Body]
        then:
            if (Old := Lamps[Player]):
                Old.RemoveFromParent()
            NewLamp := MakeLamp()
            Body.AddEntities(array{NewLamp})
            if (set Lamps[Player] = NewLamp):

    HasLampOn(Player:player, Body:entity)<decides><reads>:void =
        Lamps[Player].GetParent[] = Body

    MakeLamp():entity =
        Lamp := entity{}
        Offset := transform:
            Translation := vector3{Forward := 0.0, Left := 0.0, Up := HeightCentimeters}
        Lamp.AddComponents(array{transform_component{Entity := Lamp}, sphere_light_component{Entity := Lamp}})
        Lamp.SetLocalTransform(Offset)
        Lamp
```

This component keeps a light above every player's head. It attaches to the character entity (`GetFortCharacter[].GetEntity[]`), not to the player.

The character entity is replaced on respawn. So every 0.25 seconds the code takes the current body again and re-attaches the light if its parent differs. If you do not remove the old light yourself, two lights keep shining for about 6 seconds, until the old body leaves the scene.

While a player is down `IsActive[]` fails, so the previous light is kept. Lights of players who left are removed at the next check.

### How to place it
1. Place one entity in the scene.
2. Attach `head_lamp_component`.
3. Change the light height with HeightCentimeters.

### What attaches where

These are the results in a v44.10 session with one player.
| Operation | Player entity | Character entity |
|---|---|---|
| `AddComponents` (your component) | Does not attach. `OnAddedToScene` is not called | Attaches. `OnSimulate` and ticks run |
| `AddEntities` (child entity) | Does not attach. `GetParent[]` fails | Attaches. It follows teleports |
| `AddTag` / `ContainsTag` / `RemoveTag` | Works | Works |
| `FindDescendantEntitiesWithTag` (from the simulation entity) | Not found | Found |
| `GetGlobalTransform` | Always the origin | The character's position |
| `SetGlobalTransform` | The value changes but the character does not move | The character moves. If the destination is above the floor, it can be pulled back, as with `TeleportTo` (item 1 of [Player teleport, rotation changes and stasis](../04_Gameplay_Platform/TeleportAndStasis.md)) |
| After respawn | Same object, tags remain | A different entity without the tags, children or components |

Go from player to character with `GetFortCharacter[].GetEntity[]`. Go back with `Agent?` on the character entity's `possessable_component`. A child you attached reaches the same value with `FindAncestorComponents(possessable_component)`.

The player is not under the simulation entity, so searching downward or `SendDown` never reaches it. NPC agents behave the same: components and children do not attach, tags do.

### What happens on respawn
1. Right after elimination the old entity is still in the scene. `IsActive[]` fails.
2. The player returns in about 3.5 to 3.8 seconds. The `fort_character` stays the same, but `GetEntity[]` returns a new entity.
3. Subscriptions to `fort_character` events keep working without re-subscribing. If you subscribe again on every respawn, the same notification arrives twice (item 3 of [Elimination, respawn, spectating and end conditions](../04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)).
4. The old entity stays for about 6 seconds after the respawn, and its components keep running.

Calling `agent.Respawn(transform)` on a player who is not down is different: the entity does not change, and children and tags stay.

### Where to keep things
| What | Where |
|---|---|
| A mark that survives respawn | A tag on the player |
| A mark or visual for this body only | The character entity, re-attached after each respawn |
| Per-player logic and data | An entity you create per player ([Patterns for creating per-player entities / objects](PerPlayerEntityPattern.md)) |

### Variations

#### A mark that survives respawn
(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }

vip_tag := class(tag){}

# A tag on the player entity survives respawn
vip_marker_component<public> := class<final_super>(component):
    var Keys:[player]tag_key = map{}

    MarkAsVip(Player:player):void =
        if (not IsVip[Player]):
            Key := Player.AddTag(vip_tag{})
            if (set Keys[Player] = Key) {}

    IsVip(Player:player)<decides><reads>:void =
        Player.ContainsTag[vip_tag]

    UnmarkVip(Player:player):void =
        if (Key := Keys[Player], Player.RemoveTag[Key]) {}
        Forget(Player)

    # Also call this from PlayerRemovedEvent to drop the row of a player who left
    Forget(Player:player):void =
        var Kept:[player]tag_key = map{}
        for (Other->Key : Keys, Other <> Player):
            if (set Kept[Other] = Key) {}
        set Keys = Kept
```

Tags are the only thing you can put on the player entity, and they survive respawn. Good for marks such as "this player is a VIP".

#### Noticing a respawn
Comparing `fort_character` with the previous one does not work. Check whether `IsActive[]` failed once and then succeeded again, or whether `GetEntity[]` returns a different entity.

## Anti-patterns
- Assuming `AddEntities` reports failure. It does not; check with `GetParent[]`.
- Treating a successful `GetEntity[]` as "usable". While a player is down it still returns the old entity.
- Storing the character entity. Get it with `GetEntity[]` each time.

## Related
- [The order in which component and inventory callbacks run](CallOrder.md)
- [Using the ready-made entities](StandardEntities.md)
- [Patterns for creating per-player entities / objects](PerPlayerEntityPattern.md)
- [AddEntities](../../verse-api/Verse/entity/AddEntities.md)
- [fort_character.GetEntity](../../verse-api/Fortnite/fort_character/GetEntity.md)
