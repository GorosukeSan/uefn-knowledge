# Runtime entity construction, prefabs, following, and cleanup

> Summary: Covers how to assemble an entity at runtime (`entity{}` → `AddComponents` → `AddEntities`), how to receive prefabs, per-player visibility (`SetPresentableToPlayers`), following another entity (`SetOrigin`), and reliable cleanup of spawned objects.
> Applies to: UEFN v44.00 | Confidence: Partially verified (section-level markers take precedence)

## Problem / Background
- If you do not keep the entities you create, leftovers remain after the session ends or the feature stops.
- `SetPresentableToPlayers` (per-player visibility) was reported not to work on placed entities and to work only on entities added at runtime (as of v42). This may have changed in v43 and later.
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
- Call `AddComponents` only on the **entity the component was created for** (description in the v44.00 digest). Reattaching a component to another entity, or moving it between entities, only logs `LogEntity: Error` in v44.00, and the v44.00 release notes announce that it will be prohibited in a future version. Create a new component per target ([OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md), item 6).
  - For reference: in v43.00, a component removed with `RemoveFromEntity()` could be attached to another entity with `AddComponents` and no log appeared (Partially verified (v43.00)). The v43 release notes added a warning when `AddComponents` is used on a component already attached to another entity.
- `SetGlobalTransform` / `SetLocalTransform` on an entity without a transform_component adds one automatically and then sets the value. A GlobalTransform given at construction is overwritten by the value computed from LocalTransform, so to set a position at construction, set LocalTransform (comments on `SetGlobalTransform` / `transform_component.GlobalTransform` in the digest). However, a client `<predicts>` function cannot add a transform_component (digest (v44.00) → [01_VerseLanguage/EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md), item 9).
- In v44.00, calling `SetGlobalTransform` on a player character's entity also turns the view (camera direction) (announced in the v44.00 release notes as a bug fix; not confirmed in the editor). If you do not want the direction to change, pass a transform with only Translation changed.
### 2. Receive prefabs with an @editable `?concrete_subtype(entity)`
```verse
# fragment
@editable
EffectPrefab:?concrete_subtype(entity) = false

Spawn():void =
    if (PrefabType := EffectPrefab?):
        Instance := PrefabType{}
        ...
```
Making it an option keeps the editor from breaking when it is unset.
- Do not write code directly in a prefab (a class derived from entity); put logic and data in components. Then rearranging the prefab's structure does not require refactoring a class (the official documentation also strongly recommends this).
- v43: `<final>` was removed from built-in entity classes (weapon / held_item templates, individual Items / Weapons classes). A class derived in Verse can be spawned with `AddEntities` (Verified (v43.00)). A derivative of `held_item_template` automatically gets components such as `item_component`, but a derivative of an individual Weapons class did not get the weapon components (details: [01_VerseLanguage/ClassAndTypeDesign](../01_VerseLanguage/ClassAndTypeDesign.md), item 6).
- Entity / prefab names follow Verse identifier rules (`Door 01` with a space or `1stDoor` starting with a digit are not allowed). In v44.00 this applies to newly created ones, and existing ones will need migrating later (release notes (v44.00)). When naming through MCP or scripts, also use names that start with a letter and contain only alphanumerics and `_`. Up to v43.12 there was no identifier rule for names.
- The v44.00 release notes announce a fix for the non-deterministic concreteness check of entity prefabs (official docs; symptoms are not described).
- The v43 release note that "a prefab made from a template can be cast to the parent class" is Unverified (not confirmed in the editor as of v43.00). If you design the prefab-receiving type as a parent such as `held_item_template`, confirm the cast first.

### 3. Per-player visibility (SetPresentableToPlayers): Unverified (may have changed since v43)
- Record up to v42: it does not work on placed entities and works only on entities added at runtime with `AddEntities`. v43 fixed "inconsistency with multiple entities", so whether it now works on placed entities needs re-verification.
- Meaning of the argument (declaration in the v43 digest): an **extension function on entity** `(Entity:entity).SetPresentableToPlayers(Players:?[]player):void` (cannot be called on a component). **`false` shows to everyone; `option{array{}}` shows to no one.** `GetPresentableToPlayers()<transacts>` reads the current value. Set has no effect specifier, so it cannot be called inside a `<transacts>` function or an `if` failure context. `MinUploadedAtFNVersion := 3800`.
- To "not show the Volume to people inside it", set the real Volume to `Visible=false` (keep Queryable) and create a visual-only entity (Collidable/Queryable=false) at runtime to show selectively.
- To handle late joiners correctly, **always pass the player list** instead of `false` (everyone), and recompute on every join/leave and enter/exit.
- Call order (Disputed): one implementation says "you must call `SetPresentableToPlayers(option{array{Player}})` **before** adding to the parent, or it is visible to everyone for one frame"; another calls it after `AddEntities` (one of the latter calls it before playing a VFX, to decide who sees it first). Per-player display in the editor is Unverified. The digest does not settle it (it also does not say whether children inherit it), so choose the way that works either way: call it before as the default. [03_UI_Presentation/WorldSpaceWidgets](../03_UI_Presentation/WorldSpaceWidgets.md) (use with 3D UMG) is treated the same way. What to check in the editor: does it apply to children, does it apply to placed entities, does before / after `AddEntities` make a difference.
- For an interact whose availability must change per player, also create a detection entity (hidden, pass-through box mesh + interact derivative) at round start and show it selectively.

- The v44.00 release notes announce a fix for entities made presentable to specific players also being visible to players who joined later (official docs; not checked in a live session). Verify in a live session before dropping the recalculation on join and leave.

### 4. Follow a position without parenting (SetOrigin)
```verse
# fragment
Follower := entity{}
Root.AddEntities(array{Follower})       # add under the SimulationEntity
Follower.SetOrigin(Target)              # Target is a character entity or a moving object (an entity can be the origin directly)
Follower.SetLocalTransform(LocalOffset)
```
- Use it for grabbed points, rope beams, player accessories, and so on. Detach with `RemoveFromParent()`.
- In v44.00, `entity` implements `origin` (`GetTransform<override>` returns the entity's global transform; `@available{MinUploadedAtFNVersion := 4400}`; digest (v44.00)). In projects uploaded with v44.00 or later you can pass an entity directly as above. Runtime behavior is Unverified. Up to v43.12 an entity could only be followed with `entity_origin{Entity := Target}`.
- `entity_origin{Entity := Target}` is also usable in v44.00 (the v44.00 digest does not mark it deprecated). In new code, pass the entity directly.
- `ResetOrigin()` returns to the parent as the reference. A cycle where A uses B as its reference and B uses A fails in SetOrigin.
- From a client `<predicts>` function, reading and writing a transform that follows a non-entity origin is rejected (description in the digest (v44.00)). If the origin is an entity, this restriction does not apply.
- The bug where an entity attached to a vehicle (including via `entity_origin`) disappears or stutters was fixed in v44.00 (release notes (v44.00); not confirmed in the editor).
- Reflecting changes in same-frame queries:
  - The v43 release notes state that an Overlap / Sweep in the same frame **right after moving an already-placed entity** reflects the new position (both when moving in and out). Unverified in the editor. If it holds, the `Sleep(0.0)` between the move and the query is unnecessary (up to v42, some implementations put a `Sleep(0.0)` between each follow step).
  - For an **entity added in the same frame** (add then move immediately, move the parent, add then remove immediately), we have not checked whether it is reflected. Keeping a `Sleep(0.0)` between "add → move → check immediately" is the safe choice.
  - Likewise, when enabling physics (SetDynamic) in the same frame right after spawning or teleporting, waiting one frame first is the safe choice.

### 5. Do not rely on contact right after spawning; judge at the placed position
Do not depend on contact at the moment of spawning; design so that the judgment is always made at the position where the entity was placed.

### 6. Return reservations and borrowed resources in the spawned object's OnEndSimulation
When procedural placement borrows a range (such as grid reservations), attach a "spawned object" component to the spawned entity and return what was borrowed in its `OnEndSimulation`. Then nothing is left unreturned however it disappears (out of range, destroyed, stopped).

### 7. Hold size as @editable cm, not scale
When using a basic-shape mesh (100 cm cube centered on the origin) for detection, do not rely on placement scale; make `Radius` / `Height` (cm) @editable and apply them at spawn time. Align the bottom face to the origin.

### 8. Moving the root right after attachment leaves children offset relative to the parent (Verified (v43.00))
- For a custom character attached via a loadout prefab, the parent-relative position of children directly under the root (body) (visuals, particles, lights, camera) stayed offset upward by about 2 m (0 sideways and front/back). The value differed slightly every time. The body was on the floor, but the visuals appeared to float all the time.
- Removing the processing that moved the root to the owner's position one frame after start did not change the offset (that move is not the only cause).
- Workaround: in the root component's `OnBeginSimulation`, remember the `GetLocalTransform().Translation` of the direct children, and for about 2 seconds from the start, every frame, if the offset is 1 cm or more, restore only the position with `SetLocalTransform` (leave rotation and scale). After the restore, later movement did not offset the children again.
- How to find it: Print the child's `GetLocalTransform()` once a second. Comparing only the visual height and the body height does not tell you which one is offset.

### 9. An entity right after being added is at the origin: retry position-dependent searches until found (Partially verified)
- An entrance component searched for a nearby counterpart only once at the start of `OnSimulate`. The counterpart's prefab is placed with `SetGlobalTransform` **after** another component calls `AddEntities`, so at the time of the search it was at the origin and was not found. Fixed by re-searching at short intervals with an upper limit (only the disappearance of the failure log after the fix was confirmed).
- Do not make searches that assume the position, parenting, or components right after spawning depend on the order of spawning and placement.

### 10. Do not write the "remembered position" back every frame (Partially verified)
- A placed object ended up in the wrong position because a component remembered the position, rotation, and scale of a mesh-bearing entity in `OnBeginSimulation` and wrote all of them back on every scale change. The prefab root itself had a mesh, so after it was placed at the feet with `AddEntities` → `SetGlobalTransform`, it was returned every frame to the position from before placement.
- Remember only the scale, and when writing, re-read the current position and rotation with `GetGlobalTransform` and replace only the scale. Another component using the same pattern was also fixed. Confirmation was limited to inspecting the prefab structure via MCP and the build passing after the fix. Not confirmed in the editor at runtime.

### 11. For following, prefer `SetOrigin` over re-parenting with `SetParent` (Partially verified)
- At the moment of re-parenting, position and state shifted, and per-frame following lagged by one frame. Keep it always directly under the world, make the character the origin, and put it at a relative position (the form in item 4). Following at the feet was confirmed in a session and a screenshot. Other players' point of view is unconfirmed.
- The problem of jumping to the origin side when `SetOrigin` is removed could be avoided by taking the world position before removing, then putting it back at the same position after clearing the origin.

### 12. Show the standard interact UI with a hidden box created at runtime (Unverified: reach distance not measured)
- The touch interact button on mobile appears only "while looking at something interactable". A custom input that starts with E from anywhere within a range, regardless of where you look, could not be started on mobile.
- For the standard display, create at runtime an invisible box mesh carrying a derivative of the basic interactable component, and narrow who sees it with `SetPresentableToPlayers` (it does not work on level-placed entities). If the box is large, the camera ends up inside the box and the display does not appear, so stack boxes that are each one step larger. The reach distance is not in public material and has not been measured.

### 13. A footing with collision goes directly under the world, and while carried it becomes a child with collision off (Unverified)
- When generating a footing during an animation, if collision always follows it, it keeps colliding. The approach: directly under the SimulationEntity (with collision) while deployed, a child of the character with collision off after deploying, back to the world as a footing when the character steps off, and removed outside the range. Before removing it, move it to the world, then play the stow animation. Not confirmed in the editor.

### 14. Moving a parent also moves children located far away (Partially verified)
- When moving the entities on a board together, the parent (the whole mechanism) was moved, so children outside the board also moved, and the entrance detection seemed to vanish. In a setup where a parent holds children in other places, moving the parent propagates to them. Count the affected range before moving. It was recovered by returning them to the original position via MCP.

## Anti-patterns
- Leaving spawned objects unreferenced and abandoned.
- Restoring everyone's view with `SetPresentableToPlayers(false)` without considering late joiners.
- Adding runtime detection while leaving a placed detection mesh (it blocks the line of sight).
- Using `GetSimulationEntity[]` on something created at runtime before `AddEntities` (always fails).

## Related
- [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)
- [ComponentLifecycle](ComponentLifecycle.md)
- [SceneGraphApiConstraints](SceneGraphApiConstraints.md)
- [VolumeZoneDesign](VolumeZoneDesign.md)
- [03_UI_Presentation/WorldSpaceWidgets](../03_UI_Presentation/WorldSpaceWidgets.md)
- [01_VerseLanguage/EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md)
- [01_VerseLanguage/ClassAndTypeDesign](../01_VerseLanguage/ClassAndTypeDesign.md)
