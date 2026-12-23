# Using the ready-made entities

> Summary: For when you want to spawn items, weapons or NPCs from Verse but do not know how, or you search under a simulation entity and never find a player.
> Applies to: UEFN v44.10 | Confidence: Verified (the simulation entity tiers). The other tables were checked once. The sample code is type-checked only and was not run in UEFN in this form

## Problem / Background
There is more than one simulation entity, and where you start decides what you can find. UEFN also ships entity types for weapons, projectiles and NPCs that you can create with `{}`.

## Solution

### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Armory }
using { /Fortnite.com/Playspaces }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Attach to an entity in the scene. Gives one pistol to every player
starter_pistol_component<public> := class<final_super>(component):
    @editable
    StartDelaySeconds:float = 3.0

    OnSimulate<override>()<suspends>:void =
        # Wait a little until characters and inventories are ready
        Sleep(StartDelaySeconds)
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Player : Playspace.GetPlayers()):
                Given := GivePistol(Player)
                if (Given?):
                    Print("Pistol given")
                else:
                    Print("No inventory accepted the pistol")

    # Tries the inventories under the player and stops at the first success
    GivePistol(Player:player)<transacts>:logic =
        for (Inventory : Player.FindDescendantComponents(inventory_component)):
            Pistol := pistol_template{}
            Added := Inventory.AddItem(Pistol)
            if (Added.GetSuccess[]):
                return true
        false
```

This component waits a moment after the game starts, then puts one pistol into every player's inventory. `pistol_template` is a ready-made entity type: create it with `{}` and `AddItem` it. You need no assets of your own.

A player has a few levels of inventory entities underneath. Which one accepts an item depends on the item, so the code tries them in turn and stops at the first success. `AddItem` can fail, so always check the result with `GetSuccess[]`.

### How to place it
1. Place one entity in the scene. It needs no visuals.
2. Attach `starter_pistol_component` to it.
3. If the pistols are handed out too early, raise StartDelaySeconds.

### There are three tiers of simulation entity
```
SimulationEntity (top)
├ player (agent) ... participants
└ GameLifetimeSimulationEntity
   └ RoundLifetimeSimulationEntity ... what devices, placed objects and characters give you
      ├ level_entity ... everything you placed in the editor
      ├ character entities
      ├ entities attached to device and effect actors
      └ entities added from Verse with AddEntities
```

| How you get it | Tier |
|---|---|
| `GetSimulationEntity[]` on a device (`creative_device`) | Round |
| `GetSimulationEntity[]` on a character entity | Round |
| `GetSimulationEntity[]` on a player | Top |
| `GetSimulationEntity[]` on a simulation entity | Itself |
| An `entity{}` that is not added yet | Fails |

Searching with `FindDescendantEntities(player)` under the simulation entity taken from a device returns nothing. Get players with `GetPlayspace().GetPlayers()`. `GetParent[]` fails on every tier, so you cannot walk upward from a lower tier.

### Entities of placed objects
| Kind | Contents |
|---|---|
| Entity placed in the editor | `transform_component` plus the components you added |
| Actors such as devices and effects | Only `transform_component` and `replication_component`. You can read the location, not the mesh or the insides |
| Empty `entity{}` made in Verse | No components |

### Templates for items, weapons and projectiles
| Type | Contents |
|---|---|
| `pistol_template`, `assault_rifle_template`, `sub_machine_gun_template`, `shotgun_template` | Pick-up interaction, weapon, mesh, item data |
| `held_item_template` | Pick-up interaction, holding pose, weapon, mesh, item data |
| `projectile_template` | `fort_projectile_component`. Just adding it to the scene does not make it fly |
| NPCs and animals such as `guard_template` and `boar_template` | Health, movement and so on. They are `@experimental` |

The three items and weapons checked from `/Fortnite.com/Items` and `/Fortnite.com/Weapons` had no mesh and no `transform_component`. They are meant to go into an inventory, not to lie on the ground. `pistol_template` can be placed, but in mid-air it stays there and does not fall.

### Variations

#### Spawn a guard and make it walk
(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Spawns a guard at this entity's place and makes it walk to the goal
guard_walk_component<public> := class<final_super>(component):
    @editable
    Goal:vector3 = vector3{Forward := 500.0, Left := 0.0, Up := 0.0}

    @editable
    ReadyDelaySeconds:float = 1.0

    var SpawnedGuard:?entity = false

    OnSimulate<override>()<suspends>:void =
        if (Root := Entity.GetSimulationEntity[]):
            Start := Entity.GetGlobalTransform()
            Guard := guard_template{}
            # Set the place before the guard enters the scene
            Guard.AddComponents(array{transform_component{Entity := Guard}})
            Guard.SetLocalTransform(Start)
            Root.AddEntities(array{Guard})
            set SpawnedGuard = option{Guard}
            # Wait for the body to be ready
            Sleep(ReadyDelaySeconds)
            if (Actions := Guard.GetComponent[npc_actions_component]):
                GoalPosition := Start.Translation + Goal
                Result := Actions.NavigateTo(MakeNavigationTarget(GoalPosition))
                if (Result.GetSuccess[]):
                    Print("Arrived")

    OnEndSimulation<override>():void =
        if (Guard := SpawnedGuard?):
            Guard.RemoveFromParent()
        set SpawnedGuard = false
        (super:)OnEndSimulation()
```

Set the place of a `guard_template` with `SetLocalTransform` before adding it. Calling `SetGlobalTransform` right after adding it had no effect and the guard appeared near the origin. Goal is an offset in centimeters from the spawn place.

The NPC templates are `@experimental`, so an island that uses them cannot be published as of v44.10.

#### Read the weapon stats
Damage, FireRate and similar values of the weapon templates are readable as Verse `var`s. Whether writing them has any effect has not been checked.

### What was confirmed
- Verified (v44.10, two ways): the three tiers of simulation entity.
- Checked once (one player): contents of placed objects and templates, adding `pistol_template` to a player's inventory, spawning a guard and making it walk.
- Type-checked (v44.10): the sample code.
- Unverified: the samples as assembled here, whether tiers are rebuilt between rounds, two or more players.

## Anti-patterns
- Looking for players under the simulation entity taken from a device. Components and child entities do not attach to a player entity either (tags do); see [PlayerEntity](PlayerEntity.md).
- Moving an NPC immediately after adding it. Its body is ready a little later.
- Relying on NPC health and elimination, actually firing the weapons, or launching projectiles: these have not been checked.

## Related
- [PlayerEntity](PlayerEntity.md)
- [CallOrder](CallOrder.md)
- [NpcSpawnerDevices](../04_Gameplay_Platform/NpcSpawnerDevices.md)
- [guard_template](../../verse-api/Fortnite/guard_template/README.md)
- [AddItem](../../verse-api/UnrealEngine/inventory_component/AddItem.md)
