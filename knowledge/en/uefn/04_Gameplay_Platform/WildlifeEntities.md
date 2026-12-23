# Spawning wildlife from Verse (wildlife_template)

> Summary: Read this when spawning the boar, wolf, chicken and raptor entity templates added in v43 from Verse without a spawner. Covers the components attached, health and movement speed values, cautions when AI is not attached, and whether players have the movement components.
> Applies to: UEFN v44.10 | Confidence: Partially verified. Only the player-side movement components in section 5 were seen on v44.10; the rest is up to v44.00

## Problem / Background
- v43.00 added `boar_template` / `wolf_template` / `chicken_template` / `raptor_template` (derived from `wildlife_template`) to the digest. In v44.00 all of them are still `@experimental` (cannot be published; digest (v44.00)).
- They can be spawned as Scene Graph entities without placing an NPC spawner.
- Sometimes they are spawned but do not move (no AI is attached).

## Solution

### 1. Create `_template{}` and AddEntities
- Create `boar_template{}` etc., `AddEntities` it to the parent entity and write the position, and AI is attached and it starts moving (Partially verified (v43.00, live session)). The wolf attacked a nearby player.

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

### 2. Contents when spawned (Partially verified (v43.00, live session))
| Kind | Components | Health pool | Possessable Agent |
|---|---|---|---|
| boar | 12, 1 child | health 120 | present |
| wolf | 12, 1 child | health 250 | present |
| chicken | 12, 1 child | health 60 | present |
| raptor | 11, 1 child | health 300 | absent |
- The only pool is health (no shield / overshield).
- `LocomotionComponent` values are walk 100–150, run 600–700, sprint 700–800, acceleration 800, air control 0.9 (cm/s).
- The boar moved about 760–940 in 5 seconds.

### 3. AI is sometimes not attached
- When spawned right after the round was restarted unexpectedly, all 4 had an empty `PossessableComponent.Agent` and did not move.
- After spawning, check `PossessableComponent.Agent`, and if it is empty, wait a little and spawn again. The raptor normally has no Agent, so treat it as a kind that is not judged by the presence of an Agent. Unverified: whether a raptor moves without an Agent.

### 4. Health and damage
- `HealthComponent` is the health pipeline's `health_component`. Sending a damage_event reduces health (→ [HealthPipeline](HealthPipeline.md)).
- Known limitation (v44.00 release notes): on wildlife, `AddHealthPool` / `RemoveHealthPool` have no effect and shields do not absorb damage. The method of adding your own pool to change the amount of health cannot be used.
- The consumed value of a damage_event sent with `SendDown` is unreliable (health dropped in some runs with false, and did not drop in some runs with true). Judge by the before/after difference of `CurrentValue` in `HealthComponent.GetHealthPools()`.

### 5. Movement component (split in v44.00)
- In v44.00, `@experimental` was removed from `fort_locomotion_component`, and it now implements `enableable` and `fort_strafeable`. Speeds are `WalkSpeed` / `JogSpeed` (new) / `RunSpeed`, `SetAcceleration` / `SetAirControl`, and the sideways and backward multipliers `SidewaysSpeedModifier` / `BackwardSpeedModifier` (digest (v44.00)).
- **`SprintSpeed` / `SetSprintSpeed` were removed from `fort_locomotion_component`** and moved to `fort_sprint_component` (`SprintSpeed`, `SetSprintAcceleration`, `SetSprintEnergyCost`, etc.). A v43.x `Locomotion.SetSprintSpeed(...)` is thought not to build in v44.00 (removed in the digest; not observed in a build).
- The meaning of `RunSpeed` also changed: up to v43.12 it was "speed when not sprinting", and in v44.00 it is "speed while running; by default forward counts as running, so the forward speed" (digest description).
- Whether wildlife has a `fort_sprint_component` attached is Unverified as of v44.00. Before changing speeds, check for its presence with something like `FindDescendantComponents(fort_sprint_component)`. Unverified: whether a changed value is reflected in actual movement, and when `EnterInAirEvent` / `ExitInAirEvent` arrive.
- Player side: in v44.10, the character entity of a playing player also has `fort_locomotion_component` and others (Partially verified (v44.10, live session)).
- Earlier versions: in v43.00, `fort_locomotion_component` was absent from the player's character entity (Partially verified (v43.00, live session)). In v44.00, `fort_player_character` (a prefab of your own player character) holds `LocomotionComponent` / `SprintComponent` and so on (digest (v44.00); the release notes say Custom Player Character is a stable release). Whether it is attached to the default player was Unverified as of v44.00 → [CharacterMovementWorkarounds](CharacterMovementWorkarounds.md).

## Anti-patterns
- Assuming it moves just because it was spawned (not checking whether an Agent was attached).
- Calling `SetSprintSpeed` on `fort_locomotion_component` (moved to `fort_sprint_component` in v44.00).
- Judging hits by the consumed value of a damage_event sent to wildlife.

## Related
- [NpcSpawnerDevices](NpcSpawnerDevices.md)
- [HealthPipeline](HealthPipeline.md)
- [CharacterMovementWorkarounds](CharacterMovementWorkarounds.md)
