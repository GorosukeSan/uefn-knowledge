# Entities and components a player has by default

> Summary: A reference for which entity and component to touch when you want to change run speed, jump and the like.
> Applies to: UEFN v44.10 | Confidence: Verified (tree shape; default values were read once, and the sample below itself is type-checked only)

## Problem / Background
It is not obvious what hangs under a player or character entity.

## Solution

### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Prints the entity tree of each player and of their character
player_dump_component<public> := class<final_super>(component):

    # Wait until the character has appeared
    @editable
    StartDelaySeconds:float = 3.0

    # Too many lines at once are dropped, so wait between lines
    @editable
    LineIntervalSeconds:float = 0.1

    OnSimulate<override>()<suspends>:void =
        Sleep(StartDelaySeconds)
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Player : Playspace.GetPlayers()):
                DumpPlayer(Player)

    DumpPlayer(Player:player)<suspends>:void =
        DumpEntity(Player, "player")
        if (Body := Player.GetFortCharacter[].GetEntity[]):
            DumpEntity(Body, "body")

    DumpEntity(Target:entity, Path:string)<suspends>:void =
        Print("{Path} " + ToDiagnostic(Target))
        for (Part : Target.GetComponents()):
            Print("{Path} - " + ToDiagnostic(Part))
            Sleep(LineIntervalSeconds)
        Children := for (Child : Target.GetEntities()) { Child }
        for (Index -> Child : Children):
            DumpEntity(Child, "{Path}.{Index}")
```

This logs everything under the player entity and the character entity. `ToDiagnostic` shows the real type name of any value. Printing too much at once drops lines (it happened with about 500 lines in one frame), so it sleeps in between.

### How to place it
1. Pick one entity in the level and add player_dump_component.
2. Start a session and read the log.

### What was found
```
player (entity)
├ replication_component, camera_director_component, possessor_component
└ InventoryRoot (inventory_component, transform_component)
   ├ edit tool x1 / build parts x4 / harvest tool x1
   └ weapon hotbar, currencies, resources, ammo, traps and so on are empty

character entity (not a child of player; it sits under the round's entity)
└ 20 components, 0 child entities
```

The player and the character are in separate trees. Walking up from the character never reaches the player; use `Agent?` on `possessable_component`. The player entity has no `transform_component`.

The inventory is split by kind (editing, building, harvesting, weapons, currencies, resources, ammo, traps and so on), and all of them sit under InventoryRoot. Standard items carry `item_component`, `description_component` and `rarity_component`.

| Component | Default values |
|---|---|
| `fort_locomotion_component` | WalkSpeed 200, JogSpeed 350, RunSpeed 550, Acceleration 700, AirControl 0.95 |
| `fort_sprint_component` | SprintSpeed 770, SprintAcceleration 700, SprintEnergyCost 15 |
| `fort_jump_component` | JumpVelocity 550, JumpChainInterval 1.0 |
| `fort_crouch_component` | CrouchWalkSpeed 200, CrouchJogSpeed 225, CrouchRunSpeed 250 |
| `fort_slide_component` | MaxSlideSpeed 1200 |
| `fort_swim_component` | SwimSpeed 300 |
| `fort_mantle_component` | MinLedgeHeight 245 |
| `fort_boosted_jump_component` | VerticalVelocity 80, HorizontalVelocity 1024 |
| `fort_glide_component` | MaxLateralSpeed 1800, TerminalVelocity 500, AutoDeployHeight 3500 |
| `fort_skydive_component` | MaxAcceleration 4096 |
| `fort_down_but_not_out_component` | MaxSpeed 168, TimeToRevive 10 |

There are also `fort_hurdle_component`, `fort_strafe_component`, `health_component`, `possessable_component`, `transform_component`, `description_component`, `icon_component` and others. Speeds are in cm/s and heights in cm; island settings may change them. `fort_character` reported health 100/100, shield 0/100 and `GetMass()` 91.77.

### Variations

#### Change run speed
```verse
# fragment
if (Body := Player.GetFortCharacter[].GetEntity[], Locomotion := Body.GetComponent[fort_locomotion_component]):
    Locomotion.SetRunSpeed(700.0)
```
The value resets on respawn because the character entity is replaced, so apply it again each time ([PlayerEntity](../02_SceneGraphDesign/PlayerEntity.md)).

## Anti-patterns
- Trying to reference component types that are not in the digest: `ToDiagnostic` shows their names, but Verse cannot name them.
- Parsing `ToDiagnostic` output: it is for display only and cannot be received as a string.
- Assuming the layout is fixed across versions: in v43.12 the movement components were not on the character entity, so check again after updates.

## What was checked
- Type-checked (v44.10): the sample and fragment.
- Verified in game (v44.10, two separate sessions): tree shape and type names.
- Checked one way only: default values.
- Unverified: the sample at runtime, actual speed and height after changing values, different island settings, a second player.

## Related
- [PlayerEntity](../02_SceneGraphDesign/PlayerEntity.md)
- [StandardEntities](../02_SceneGraphDesign/StandardEntities.md)
- [InventorySlots](InventorySlots.md)
