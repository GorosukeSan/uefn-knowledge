# Attaching several components of the same base to one entity (they attach at runtime, not in the editor; design one entity per Action)

> Summary: In v43.00, two components derived from the same base (a `<final_super>` hierarchy) could both be attached to one entity at runtime with Verse `AddComponents`. The editor and the MCP AddComponent reject this ("one per type, subclasses included"). To keep level layouts simple and lookups by base type unambiguous, design for "one component per hierarchy per entity" and "one entity per Action". Add a component **only to the entity it was created for**. Moving it to another entity only logs an error (`LogEntity: Error`) in v44.00, and the v44.00 release notes announce that it will be prohibited in a later version.
> Applies to: UEFN v44.00 | Confidence: Partially verified

## Problem / Background
- **At runtime (Verse `AddComponents`) both components attach.** Calling `AddComponents` with two components derived from the same base on one entity attached both, whether or not the derived class had `<final_super>` (`GetComponents()` count = 2; Partially verified (v43.00)). Only empty custom components were tried. Whether standard components such as mesh or light behave the same is Unverified.
- **The editor and MCP refuse.** Attaching two derivatives of the same base to one entity in the editor or via MCP failed with `Could not attach component` (Partially verified (v43.00)). The MCP `EntityToolset` description (up to v43.12) also says "one per type, subclasses included". Anything you place in the level is subject to this limit.
- The base must be `class<final_super>(component)`. A class that inherits `component` directly without `<final_super>` gives 3680 (Build-verified (v43.00)).
- With two components of one hierarchy, `GetComponent[Base]` can return only one of them, so the code ends up depending on which one it returns. Whether `GetComponent` on the base type returns a derived component at all is unverified (the digest does not say).
- Design for one mesh per entity as well. Interaction detection uses the mesh collision, so do not put a detection mesh and a visual mesh on the same entity.
- Verse has no multiple inheritance, so one class cannot be both a "condition" and a "mover".
- The official docs (mesh-component / creating-your-own-component-using-verse) also allow only one component of the same class or a derived class per entity. For example, once a `capsule_light_component` is attached you cannot attach a `rect_light_component` (both derive from `light_component`). Another official page has an example putting `point_light_component` and `rect_light_component` on one entity, which conflicts; follow the former. Also, a removed component added back with `AddComponents` cannot change its parent entity (official docs; not observed in the editor).
- When `AddComponents` is called from Verse, a component that is not allowed to be added is **skipped without an error** (the digest comment on `AddComponents`: "If a component is not allowed to be added to this entity it is skipped"; same in v44.00; declared in the digest). The editor and MCP AddComponent return an error instead.

## Solution

### 1. One entity = one Action (stack Kits per entity)
```
Feature (feature_component)
├─ Action_Timer   (timer_action_component)      ← one action derivative each
├─ Action_Spawn   (spawn_action_component)
└─ Action_Reward  (reward_action_component)
```
The parent collects and calls them with `Entity.FindDescendantComponents(action_base_component)`. If you want to layer an audio mixer / BGM, split those into child entities too.
- At runtime two can share an entity, but keep this shape for two reasons: the editor cannot place the same layout, and `GetComponent` by base type returns only one.

- Example (an ability system): derive dash / heal / spawn_fx from the ability base `ability_component<abstract><final_super>(component)`. Attaching a second ability to one item entity with the MCP AddComponent gave "Could not attach component". Instead, make one ability = one child entity, line them up under the item, and have the activating side collect them with `GetComponent[ability_component]` from the root and its direct children. Prefabbing (CreatePrefabFromEntities) carries the children along. The child entity name becomes the CSV column name, so it is also a stable unit for data (see 7 in [05_Tooling_AIWorkflow/CsvToLevelDataPipeline](../05_Tooling_AIWorkflow/CsvToLevelDataPipeline.md)).

### 2. Give roles that must sit side by side separate bases
Roles that must coexist on one entity (for example condition and movement) should each have their own base that inherits `component` directly (`class<final_super>(component)`). Do not nest their inheritance trees. Then the editor can place them on the same entity.

### 2b. Whether to put `<final_super>` on derived classes
- At runtime the presence of `<final_super>` on the derived class made no difference (both attach; Partially verified (v43.00)). It cannot be used to limit the count.
- `<final_super>` is required only on a base that inherits `component` directly (3680 without it). It is optional on derived classes.
- To enforce "one per entity", rely on the comment in 3 and the check in 5, not on the type.

### 3. Write "at most one per entity" in the class header comment
For hierarchies that compete for position or state (derivatives of a player-attached view, a mover, a target, an item-holding check), state in the base's comment that "derivatives are limited to one per entity". This prevents misplacement when someone builds the level tree. Runtime does not stop it, so the comment is the only guard.

### 4. One mesh per entity
If the parent carries the visual mesh, put the detection mesh on a child entity (or drop it).

### 5. Check that the component attached
After `AddComponents`, confirm with `GetComponent[T]` and Print on failure (in case it was skipped silently). If you assume you never attach two of the same hierarchy, also check before attaching that `GetComponent[Base]` fails.

### 6. Add a component only to the entity it was created for (do not move it)
- The v44.00 digest on `AddComponents`: "Only add a component to the entity it was created for. Adding it to a different entity is unsupported and must not be relied on." (declared in the digest)
- According to the v44.00 release notes, moving a component (calling `AddComponents` on an entity other than the one it was built for, or moving it between entities) only logs `LogEntity: Error` in 44.00 and does not stop it, and it is announced that a later version will prohibit it (Official docs). Calling `RemoveFromEntity()` first and then adding to another entity also counts as "moving between entities".
- In v43.00, a component removed with `RemoveFromEntity()` could be added to another entity with `AddComponents`, with no warning or error log (Partially verified (v43.00)).
- So when another entity needs the same feature, **create a new component for the target**. Create it as `xxx_component{Entity := Target}` and never let `Entity :=` and the entity you call AddComponents on disagree.
- To find leftover moves in existing code, look for `LogEntity: Error` in the run log and grep for places that call `AddComponents` on another entity after `RemoveFromEntity()`.

```verse
# fragment
# Recommended: create a new component of the same type for the target entity
NewMesh := my_mesh_component{Entity := Other}
Other.AddComponents(array{NewMesh})
# Do not use (error log in 44.00, prohibited later): Old.RemoveFromEntity(); Other.AddComponents(array{Old})
```

### Sample: create for the target entity and check

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

marker_component<public> := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("marker attached")

# create a dedicated component for each child entity
marker_installer_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        for (Target : Entity.GetEntities()):
            Install(Target)

    Install<private>(Target:entity):void =
        if (Target.GetComponent[marker_component]):
            Print("already has one")
        else:
            NewMarker := marker_component{Entity := Target}
            Target.AddComponents(array{NewMarker})
            # it can be skipped silently, so check that it is attached
            if (not Target.GetComponent[marker_component]):
                Print("add failed")
```
(type-checked, v44.10)

It checks for an existing component of the same base before adding and verifies again afterwards. Instead of moving a component between entities, create a new one per target. It is type-checked only and has not been run in UEFN.

## Anti-patterns
- Attaching two derivatives of the same base to one entity just because it worked at runtime (the editor cannot reproduce it, and `GetComponent[Base]` depends on which one comes back).
- Believing `<final_super>` on a derived class guarantees "one per entity" (it is not enforced at runtime).
- Making a condition base a derivative of the action base.
- Designing around re-attaching a removed component to another entity (error log in 44.00, prohibited later).

## Related
- [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)
- [05_Tooling_AIWorkflow/CsvToLevelDataPipeline](../05_Tooling_AIWorkflow/CsvToLevelDataPipeline.md)
