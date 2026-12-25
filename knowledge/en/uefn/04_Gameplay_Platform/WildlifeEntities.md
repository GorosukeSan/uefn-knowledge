# Spawning wildlife from Verse (wildlife_template)

> Summary: Read this when spawning the boar, wolf, chicken and raptor entity templates added in v43 from Verse without a spawner. Covers the components attached, health and movement speed values, cautions when AI is not attached, and whether players have the movement components.
> Applies to: UEFN v44.10

## Problem / Background
- v43.00 added `boar_template` / `wolf_template` / `chicken_template` / `raptor_template` (derived from `wildlife_template`) to the digest. In v44.00 all of them are still `@experimental` (cannot be published).
- They can be spawned as Scene Graph entities without placing an NPC spawner.
- Sometimes they are spawned but do not move (no AI is attached).

## Solution

### 1. Create `_template{}` and AddEntities
- Create `boar_template{}` etc., `AddEntities` it to the parent entity and write the position, and AI is attached and it starts moving. The wolf attacked a nearby player.

(type-checked, v44.00. It uses `@experimental` types, so it cannot be used on an island you publish)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/Characters }

# Spawn a wolf under the parent entity and write its position
SpawnWolf<public>(Parent:entity, Where:transform):entity =
    Wolf := wolf_template{}
    Parent.AddEntities(array{Wolf})
    Wolf.SetGlobalTransform(Where)
    Wolf

# Caller: spawn at this entity's position
wolf_spawn_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        Wolf := SpawnWolf(Entity, Entity.GetGlobalTransform())
        Print("Spawned a wolf")
```
- If you cast to `wildlife_template[Animal]`, you can get `PossessableComponent` / `ActionsComponent` (`npc_actions_component`) / `AwarenessComponent` / `LocomotionComponent` / `HealthComponent` / `Cosmetic` as fields.

### 2. Contents when spawned
| Kind | Components | Health pool | Possessable Agent |
|---|---|---|---|
| boar | 12, 1 child | health 120 | present |
| wolf | 12, 1 child | health 250 | present |
| chicken | 12, 1 child | health 60 | present |
| raptor | 11, 1 child | health 300 | absent |
- The only pool is health (no shield / overshield).
- In a v43.00 session, the `LocomotionComponent` values were walk 100–150, run 600–700, sprint 700–800, acceleration 800, air control 0.9 (cm/s).
- The boar moved about 760–940 in 5 seconds.

### 3. AI is sometimes not attached
- In a v43.00 session, when spawned right after the round restarted, all 4 had an empty `PossessableComponent.Agent` and did not move.
- After spawning, check `PossessableComponent.Agent`, and if it is empty, wait a little and spawn again. The raptor normally has no Agent, so treat it as a kind that is not judged by the presence of an Agent.

### 4. Health and damage
- `HealthComponent` is the health pipeline's `health_component`. Sending a damage_event reduces health (→ [Health pipeline](HealthPipeline.md)).
- Known limitation (v44.00 release notes): on wildlife, `AddHealthPool` / `RemoveHealthPool` have no effect and shields do not absorb damage. The method of adding your own pool to change the amount of health cannot be used.
- The consumed value of a damage_event sent with `SendDown` is unreliable (health dropped in some runs with false, and did not drop in some runs with true). Judge by the before/after difference of `CurrentValue` in `HealthComponent.GetHealthPools()`.

### 5. Movement component (split in v44.00)
- In v44.00, `@experimental` was removed from `fort_locomotion_component`, and it now implements `enableable` and `fort_strafeable`. Speeds are `WalkSpeed` / `JogSpeed` (new) / `RunSpeed`, `SetAcceleration` / `SetAirControl`, and the sideways and backward multipliers `SidewaysSpeedModifier` / `BackwardSpeedModifier`.
- **`SprintSpeed` / `SetSprintSpeed` were removed from `fort_locomotion_component`** and moved to `fort_sprint_component` (`SprintSpeed`, `SetSprintAcceleration`, `SetSprintEnergyCost`, etc.). The v43.x call `Locomotion.SetSprintSpeed(...)` does not exist in the v44.00 digest.
- The meaning of `RunSpeed` also changed: up to v43.12 it was "speed when not sprinting", and in v44.00 it is "speed while running; by default forward counts as running, so the forward speed" (digest description).
- Before changing wildlife speeds, check whether a `fort_sprint_component` is present with something like `FindDescendantComponents(fort_sprint_component)`.
- Player side: in v44.10, the character entity of a playing player also has `fort_locomotion_component` and others.
- Earlier versions: in v43.00, `fort_locomotion_component` was absent from the player's character entity. In v44.00, `fort_player_character` (a prefab of your own player character) holds `LocomotionComponent` / `SprintComponent` and so on. The release notes say Custom Player Character is a stable release → [Workarounds for flying, jump limits and smooth character movement](CharacterMovementWorkarounds.md).

## Anti-patterns
- Assuming it moves just because it was spawned (not checking whether an Agent was attached).
- Calling `SetSprintSpeed` on `fort_locomotion_component` (moved to `fort_sprint_component` in v44.00).
- Judging hits by the consumed value of a damage_event sent to wildlife.

## Related
- [NPC spawners and controlling NPCs](NpcSpawnerDevices.md)
- [Health pipeline](HealthPipeline.md)
- [Workarounds for flying, jump limits and smooth character movement](CharacterMovementWorkarounds.md)
