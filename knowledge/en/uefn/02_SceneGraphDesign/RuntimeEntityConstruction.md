# Runtime entity construction, prefabs, following, and cleanup

> Summary: Covers how to assemble an entity at runtime (`entity{}` → `AddComponents` → `AddEntities`), how to receive prefabs, per-player visibility (`SetPresentableToPlayers`), following another entity (`SetOrigin`), and reliable cleanup of spawned objects.
> Applies to: UEFN v44.00

## Problem / Background
- If you do not keep the entities you create, leftovers remain after the session ends or the feature stops.
- In `SetPresentableToPlayers` (per-player visibility), the argument `false` means "show to everyone", not "show to no one".
- Enable / Disable of interact-type components affects everyone; it cannot be disabled per player.

## Solution

### 1. Assembly procedure
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

marker_component<public> := class<final_super>(component){}

builder_component<public> := class<final_super>(component):
    var Built:[]entity = array{}

    OnSimulate<override>()<suspends>:void =
        defer:
            for (E : Built):
                E.RemoveFromParent()
            set Built = array{}
        # Caller: build one at our position and use the returned entity directly
        Spawned := Build(Entity.GetGlobalTransform())
        if (Spawned.IsInScene[]):
            Print("built")
        Sleep(Inf)

    Build(TargetTransform:transform):entity =
        Child := entity{}
        Marker := marker_component{Entity := Child}   # create a component with its owning entity specified
        Child.AddComponents(array{Marker})
        Entity.AddEntities(array{Child})
        Child.SetGlobalTransform(TargetTransform)
        set Built += array{Child}
        Child
```
(type-checked, v44.10)
- Keep spawned objects in an array / option and call `RemoveFromParent()` in `OnEndSimulation` or in a `defer` in `OnSimulate`.
- Create one holder entity and hang everything under it, so everything can be removed at once (the comment on `GetParent` in the digest says: "the parent manages the lifetime of its children; when the parent leaves the scene, child entities and components leave together").
- `RemoveFromParent()` does not delete; it takes the entity out of the scene. A removed entity can be put back with `AddEntities`, and the lifecycle hooks are called again at that point (comment on `RemoveFromParent` in the digest).
- A child added to a parent that is already simulating catches up to the parent's phase (comment on `AddEntities` in the digest: "advances the lifecycle until it matches the parent's state").
- Call `AddComponents` only on the **entity the component was created for** (description in the v44.00 digest). Reattaching a component to another entity, or moving it between entities, only logs `LogEntity: Error` in v44.00, and the v44.00 release notes announce that it will be prohibited in a future version. Create a new component per target ([Attaching several components of the same base to one entity](OneComponentPerBasePerEntity.md), item 6).
  - For reference: in v43.00, a component removed with `RemoveFromEntity()` could be attached to another entity with `AddComponents` and no log appeared. The v43 release notes added a warning when `AddComponents` is used on a component already attached to another entity.
- `SetGlobalTransform` / `SetLocalTransform` on an entity without a transform_component adds one automatically and then sets the value. A GlobalTransform given at construction is overwritten by the value computed from LocalTransform, so to set a position at construction, set LocalTransform (comments on `SetGlobalTransform` / `transform_component.GlobalTransform` in the digest). However, a client `<predicts>` function cannot add a transform_component (digest (v44.00) → [01_VerseLanguage/EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md), item 9).
- According to the v44.00 release notes, calling `SetGlobalTransform` on a player character's entity also turns the view (camera direction). If you do not want the direction to change, pass a transform with only Translation changed. Match the destination to the floor height. Moving to a spot above the floor can pull the character back, with `TeleportTo` as well as `SetGlobalTransform` (item 1 of [Player teleport, rotation changes and stasis](../04_Gameplay_Platform/TeleportAndStasis.md)).
### 2. Receive prefabs with an @editable `?concrete_subtype(entity)`
```verse
@editable
EffectPrefab:?concrete_subtype(entity) = false

Spawn():void =
    if (PrefabType := EffectPrefab?):
        Instance := PrefabType{}
        ...
```
Making it an option keeps the editor from breaking when it is unset.
- Do not write code directly in a prefab (a class derived from entity); put logic and data in components. Then rearranging the prefab's structure does not require refactoring a class (the official documentation also strongly recommends this).
- v43: `<final>` was removed from built-in entity classes (weapon / held_item templates, individual Items / Weapons classes). A class derived in Verse can be spawned with `AddEntities` (v43.00). A derivative of `held_item_template` automatically gets components such as `item_component`, but a derivative of an individual Weapons class does not get the weapon components (details: [01_VerseLanguage/ClassAndTypeDesign](../01_VerseLanguage/ClassAndTypeDesign.md), item 6).
- Entity / prefab names follow Verse identifier rules (`Door 01` with a space or `1stDoor` starting with a digit are not allowed). In v44.00 this applies to newly created ones, and existing ones will need migrating later (release notes (v44.00)). When naming through MCP or scripts, also use names that start with a letter and contain only alphanumerics and `_`. Up to v43.12 there was no identifier rule for names.
- The v44.00 release notes announce a fix for the non-deterministic concreteness check of entity prefabs (symptoms are not described).
- The v43 release notes say that a prefab made from a template can be cast to the parent class. A cast is an expression that can fail, so check it inside an `if` before using the result.

### 3. Per-player visibility (SetPresentableToPlayers)
- Meaning of the argument (declaration in the digest): an **extension function on entity** `(Entity:entity).SetPresentableToPlayers(Players:?[]player):void` (cannot be called on a component). **`false` shows to everyone; `option{array{}}` shows to no one.** `GetPresentableToPlayers()<transacts>` reads the current value. Set has no effect specifier, so it cannot be called inside a `<transacts>` function or an `if` failure context. `MinUploadedAtFNVersion := 3800`.
- To "not show the Volume to people inside it", set the real Volume to `Visible=false` (keep Queryable) and create a visual-only entity (Collidable/Queryable=false) at runtime to show selectively.
- To handle late joiners correctly, **always pass the player list** instead of `false` (everyone), and recompute on every join/leave and enter/exit.
- Call it **before** adding the entity to its parent with `AddEntities`, so that who sees it is decided before it enters the scene. [03_UI_Presentation/WorldSpaceWidgets](../03_UI_Presentation/WorldSpaceWidgets.md) (use with 3D UMG) uses the same order. The players set on a parent are not copied to its children: in v44.00, after setting `option{array{}}` on a parent, `GetPresentableToPlayers()` of the child still returned `false`.
- For an interact whose availability must change per player, also create a detection entity (hidden, pass-through box mesh + interact derivative) at round start and show it selectively.

- The v44.00 release notes announce a fix for entities made presentable to specific players also being visible to players who joined later.

### 4. Follow a position without parenting (SetOrigin)
```verse
Follower := entity{}
Root.AddEntities(array{Follower})       # add under the SimulationEntity
Follower.SetOrigin(Target)              # Target is a character entity or a moving object (an entity can be the origin directly)
Follower.SetLocalTransform(LocalOffset)
```
- Use it for grabbed points, rope beams, player accessories, and so on. Detach with `RemoveFromParent()`.
- In v44.00, `entity` implements `origin` (`GetTransform<override>` returns the entity's global transform; `@available{MinUploadedAtFNVersion := 4400}`; digest (v44.00)). In projects uploaded with v44.00 or later you can pass an entity directly as above. Up to v43.12 an entity could only be followed with `entity_origin{Entity := Target}`.
- `entity_origin{Entity := Target}` is also usable in v44.00 (the v44.00 digest does not mark it deprecated). In new code, pass the entity directly.
- `ResetOrigin()` returns to the parent as the reference. A cycle where A uses B as its reference and B uses A fails in SetOrigin.
- From a client `<predicts>` function, reading and writing a transform that follows a non-entity origin is rejected (description in the digest (v44.00)). If the origin is an entity, this restriction does not apply.
- The bug where an entity attached to a vehicle (including via `entity_origin`) disappears or stutters is announced as fixed in the v44.00 release notes.
- Reflecting changes in same-frame queries:
  - The v43 release notes state that an Overlap / Sweep in the same frame **right after moving an already-placed entity** reflects the new position (both when moving in and out).
  - For an **entity added in the same frame** (add then move immediately, move the parent, add then remove immediately), the release notes say nothing. When you do "add → move → check" in a row, put a `Sleep(0.0)` before the check.
  - Likewise, when enabling physics (SetDynamic) in the same frame right after spawning or teleporting, waiting one frame first is the safe choice.

### 5. Do not rely on contact right after spawning; judge at the placed position
Do not depend on contact at the moment of spawning; design so that the judgment is always made at the position where the entity was placed.

### 6. Return reservations and borrowed resources in the spawned object's OnEndSimulation
When procedural placement borrows a range (such as grid reservations), attach a "spawned object" component to the spawned entity and return what was borrowed in its `OnEndSimulation`. Then nothing is left unreturned however it disappears (out of range, destroyed, stopped).

### 7. Hold size as @editable cm, not scale
When using a basic-shape mesh (100 cm cube centered on the origin) for detection, do not rely on placement scale; make `Radius` / `Height` (cm) @editable and apply them at spawn time. Align the bottom face to the origin.

### 8. Moving the root right after attachment leaves children offset relative to the parent
- When a custom character is attached via a loadout prefab, the parent-relative position of children directly under the root (body) can stay offset. In a v43.00 session, the visuals and the camera were offset upward by about 2 m (0 sideways and front/back). The value differs slightly every time. The body is on the floor, but the visuals appear to float all the time.
- Removing the processing that moved the root to the owner's position one frame after start did not change the offset (that move is not the only cause).
- Workaround: in the root component's `OnBeginSimulation`, remember the `GetLocalTransform().Translation` of the direct children, and for about 2 seconds from the start, every frame, if the offset is 1 cm or more, restore only the position with `SetLocalTransform` (leave rotation and scale). After the restore, later movement does not offset the children again.
- How to find it: Print the child's `GetLocalTransform()` once a second. Comparing only the visual height and the body height does not tell you which one is offset.

### 9. An entity right after being added is at the origin: retry position-dependent searches until found
- Searching for a nearby counterpart only once at the start of `OnSimulate` can miss it. This happens when the counterpart's prefab is placed with `SetGlobalTransform` **after** `AddEntities`: at the time of the search it is still at the origin. Search again at short intervals with an upper limit, and it is found.
- Do not make searches that assume the position, parenting, or components right after spawning depend on the order of spawning and placement.

### 10. Do not write the "remembered position" back every frame
- If a component remembers the position, rotation, and scale of an entity in `OnBeginSimulation` and writes all of them back on every scale change, the object ends up in the wrong position. Even after it is placed with `AddEntities` → `SetGlobalTransform`, it is returned every frame to the position remembered before placement.
- Remember only the scale, and when writing, re-read the current position and rotation with `GetGlobalTransform` and replace only the scale.

### 11. For following, prefer `SetOrigin` over re-parenting with `SetParent`
- At the moment of re-parenting, position and state shift, and per-frame following lags by one frame. Keep it always directly under the world, make the character the origin, and put it at a relative position (the form in item 4).
- Removing `SetOrigin` has made an entity jump to the origin side. In v44.10, `ResetOrigin()` kept the world position, rotation and scale, even when the parent was away from the origin, rotated and scaled. If a jump would be a problem, take the world position before removing, then put the entity back there after clearing the origin ([SetOrigin](../../verse-api/Verse/entity/SetOrigin.md)).

### 12. Show the standard interact UI with a hidden box created at runtime
- The touch interact button on mobile appears only "while looking at something interactable". With a custom input that starts with E from anywhere within a range, regardless of where you look, no button appears on mobile.
- For the standard display, create at runtime an invisible box mesh carrying a derivative of the basic interactable component, and narrow who sees it with `SetPresentableToPlayers`. If the box is large, the camera ends up inside the box and the display does not appear, so stack boxes that are each one step larger. The reach distance is not in public material.

### 13. Moving a parent also moves children located far away
- If you move a parent in order to move the entities in one place together, its children located elsewhere move too. If such a child handles detection, the detection seems to vanish. In a setup where a parent holds children in other places, moving the parent propagates to them. Count the affected range before moving.

## Anti-patterns
- Leaving spawned objects unreferenced and abandoned.
- Restoring everyone's view with `SetPresentableToPlayers(false)` without considering late joiners.
- Adding runtime detection while leaving a placed detection mesh (it blocks the line of sight).
- Using `GetSimulationEntity[]` on something created at runtime before `AddEntities` (always fails).

## Related
- [Attaching several components of the same base to one entity](OneComponentPerBasePerEntity.md)
- [Component lifecycle](ComponentLifecycle.md)
- [Constraints and workarounds of standard Scene Graph components / APIs](SceneGraphApiConstraints.md)
- [Designing area detection](VolumeZoneDesign.md)
- [03_UI_Presentation/WorldSpaceWidgets](../03_UI_Presentation/WorldSpaceWidgets.md)
- [01_VerseLanguage/EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md)
- [01_VerseLanguage/ClassAndTypeDesign](../01_VerseLanguage/ClassAndTypeDesign.md)
