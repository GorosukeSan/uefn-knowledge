# Constraints and workarounds of standard Scene Graph components / APIs (those that affect design)

> Summary: A collection of Scene Graph constraints that affect design decisions. A raycast substitute (`FindSweepHits`, and how to get the mesh that was hit), standard components that cannot be inherited, reusing existing standard components, quirks of lights, keyframed movement and interact (per-agent cooldown), composing movement, the effect of a mesh on navigation (`CanAffectNavigation`), and custom collision queries not picking up level StaticMeshes.
> Applies to: UEFN v44.00

## Problem / Background
If you design without knowing the constraints of standard components, you find out later that you relied on inheritance, duplicated an existing component, or cannot perform a check.

## Solution

### 1. Look for a standard component in the digest before creating a new one
- Display name and description are `description_component` in `/Verse.org/Presentation`; the icon is `icon_component` in `/Verse.org/SceneGraph`. Building your own for the same responsibility causes name collisions and ignores editor settings.
- Digests are under `Digests` in a local Verse project, or in `*.digest.verse`.

### 2. For standard components that cannot be inherited, write values at runtime with public setters
- `fort_trace_weapon_component` and similar are `class<internal>` with `var<private>` values, so they cannot be overridden. Write weapon performance at runtime with the public Set functions, and restore the items you do not write to the defaults captured at start.
- `fort_projectile_component` can be inherited, but the inherited defaults (Speed etc.) cannot be changed from Verse, so set them in the prefab.
- `GetInstigator[]` of `fort_projectile_component` may fail when called at the top of a subclass's `OnSimulate` because the value is not set yet. Reading after a `Sleep` works.
- Do not call non-rollbackable APIs (`AddComponents`, attaching/detaching rarity components, etc.) inside a `<transacts>` failure context. Pass to `AddComponents` only components created for that entity (reattaching to another entity is unsupported in v44.00; [Attaching several components of the same base to one entity](OneComponentPerBasePerEntity.md), item 6).
- `SetPresentableToPlayers` also has no effect specifier, so it cannot be called inside `<transacts>` / a failure context (the declaration is `(Entity:entity).SetPresentableToPlayers(Players:?[]player):void`).

### 3. Substitute FindSweepHits (sweeping a point) for raycasts
Which settings work and how to filter targets are covered in [Casting a ray](Raycast.md). This section has a ground search example and finer points about the checks.

```verse
# Own helper (not an official API): succeeds if E or one of its ancestors is a character or a player. Used to identify characters and their held items
(E:entity).IsCharacterPart<public>()<decides><transacts>:void =
    if:
        not agent[E]
        not E.GetComponent[possessable_component].Agent?
    then:
        Parent := E.GetParent[]
        Parent.IsCharacterPart[]

FindGroundBelow(Start:transform, SearchLength:float)<decides><transacts>:vector3 =
    Grounds := for:
        Hit : Entity.FindSweepHits(vector3{Up := -SearchLength}, Start, collision_point{})
        Hit.TargetVolume.Collidable?
        not Hit.TargetComponent.Entity.IsCharacterPart[]
    do:
        Hit.ContactPosition
    # Sorted nearest first, so the first one is the nearest ground
    Grounds[0]
```
- `entity` has no `GetAgent` (the `GetAgent` in the v43 digest is a method of `fort_character` and similar). The cast `agent[Entity]` does not recognize a character's entity. To get the agent, use `Entity.GetComponent[possessable_component].Agent?`. Walking up from a held item leads to the player's entity, not the character's. `agent[Entity]` does recognize that one, so the helper above checks both.
- Hits are sorted nearest first, so the first one that passes the conditions is the nearest ground.
- Read the position from `ContactPosition`. For a point, it is the same as moving `SourceHitDistance` from the start.
- **Getting the mesh that was hit (v43)**: `overlap_hit` / `sweep_hit` gained `SourceMeshHandle` / `TargetMeshHandle` (`mesh_part_handle`). `TargetMeshHandle.GetComponent[]` returns the `mesh_component` that was hit (the same as `TargetComponent`), `TargetMeshHandle.GetEntity[]` returns the other entity, and `SourceMeshHandle.GetComponent[]` returns your own mesh. They work for both Overlap and Sweep (v43.00). The handle type itself is `<epic_internal>` (you cannot create one), and `GetComponent[]` / `GetEntity[]` fail for a counterpart you cannot access, so read them in a failure context.
```verse
for:
    Hit : Entity.FindOverlapHits()
    Mesh := Hit.TargetMeshHandle.GetComponent[]
    Other := Hit.TargetMeshHandle.GetEntity[]
do:
    OnTouched(Other, Mesh)
```
  - Even when overlapping a counterpart that has two meshes (a cube and a sphere) on one entity, only one hit (the cube) came back (v43.00). If you want hits separated per mesh, split each mesh into its own child entity.
- Exclude non-collidable Volumes, characters and their held items, and descendants of the object you are about to place.
- **`collision_capsule.Length` is the full length including both hemispheres** (measured in v43.00). The reach from the center up and down was `max(Length / 2, Radius)`. This differs from the digest comment ("distance between the centers of the two end hemispheres"), so treat the editor behavior as correct.
  - Measured (sweep the center from above the floor downward; center height − floor height at the moment of touching the floor): R40·L100 → 50, R20·L100 → 50, R40·L0 → 40, R40·L200 → 100, R10·L0 → 10.
  - To make a body of height H and radius R from the feet, use `Length = Max(H, 2R)` with the center at feet + H/2. With `Length = H − 2R` the lower end is R above the feet, and the body sinks into the floor by R minus the margin.
- `FindOverlapHits` also returns the floor as an overlap, so it is unsuitable for checking a destination. A ray at foot height misdetects a step as a wall, so raise it.
- The v43 release notes state that an Overlap / Sweep in the same frame **right after moving a placed entity** reflects the new position. An entity **added in the same frame** is a different case ([Runtime entity construction, prefabs, following, and cleanup](RuntimeEntityConstruction.md), item 4).
- Do not wait for physics results (coming to rest, no longer touching) with a fixed Sleep; use "poll the condition and return false on timeout". A Sleep alone may not line up physics and Verse timing.
```verse
AwaitUntil(Check:type{_()<transacts>:logic}, MaxSeconds:float)<suspends>:logic =
    var Elapsed:float = 0.0
    loop:
        if (Check()?) then return true
        if (Elapsed >= MaxSeconds) then return false
        Sleep(0.1)
        set Elapsed += 0.1
```

#### Example: drop onto the ground at start

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# Sweep a point downward and lower the entity onto the nearest ground
snap_to_ground_component := class<final_super>(component):
    @editable
    SearchLength:float = 2000.0

    OnSimulate<override>()<suspends>:void =
        Sleep(0.5)
        Start := Entity.GetGlobalTransform()
        if (Drop := FindGroundDistance[Start]):
            Landed := transform:
                Translation := Start.Translation + vector3{Up := -Drop}
                Rotation := Start.Rotation
                Scale := Start.Scale
            Entity.SetGlobalTransform(Landed)
        else:
            Print("no ground")

    FindGroundDistance(Start:transform)<decides><transacts>:float =
        var Best:float = SearchLength + 1.0
        Downward := vector3{Up := -SearchLength}
        for:
            Hit : Entity.FindSweepHits(Downward, Start, collision_point{})
            Hit.TargetVolume.Collidable?
            Hit.SourceHitDistance < Best
            not IsIgnored[Hit.TargetComponent.Entity]
        do:
            set Best = Hit.SourceHitDistance
        Best <= SearchLength
        Best

    # Do not treat this entity and its children, or characters and their held items, as ground
    IsIgnored(Target:entity)<decides><transacts>:void =
        if:
            Target <> Entity
            not agent[Target]
            not Target.GetComponent[possessable_component]
        then:
            IsIgnored[Target.GetParent[]]
```

Attach it to an entity placed in the air and, after 0.5 seconds, the component lowers it so that the entity's origin sits on the ground below. It picks the nearest distance among the hits and skips non-colliding volumes and characters. A point sweep can also hit the entity's own mesh, so the entity and its children are skipped too. People can stand on a floor whose `Collidable` is false, but this sample does not count it as ground. The destination comes from the start point and `SourceHitDistance`, not from ContactPosition.

### 4. For custom movement, check hits with a Sweep first and reflect
Check the movement with `FindSweepHits(Displacement)` first; if it hits, reflect with `V - 2(V·N)N`, otherwise `SetGlobalTransform`. DeltaTime is the difference of `GetSimulationElapsedTime` (minimum 0.001).

### 5. Stack movement components with separate axes to compose them
Make the orbit (Forward/Left), vertical (Up) and rotation separate components; every frame, read `GetLocalTransform()`, overwrite only your own component, and `SetLocalTransform`. Since responsibilities do not overlap, stacking them on the same entity composes the motion. Compute time from elapsed time (no accumulated error).

### 6. keyframed_movement_component
- Pass `keyframed_movement_delta{Transform, Duration, Easing}` to `SetKeyframes(array{...}, pingpong_keyframed_movement_playback_mode{})` (there are also `loop_` / `oneshot_` versions; v43 digest). The delta's Scale is `vector3{}` (zero). Set `PlayOnStart=false` and call `Play()` / `Pause()` from another component.
- It moves smoothly on everyone's screen (position is not synchronized every frame).
- After the movement has finished, `SetGlobalTransform` can put the object back. While it is playing, the write is overwritten by the movement on the next frame, so call `Stop` or `Pause` first. The digest says `Stop` resets to the initial state, but on its own it leaves the object where it is (v44.10). To return it smoothly, play a short oneshot with a delta from the current position to the placed position.

### 7. Light: get it by the base type or by a derived type
With `GetComponent[light_component]` you can operate the `ColorFilter` of every kind because `GetComponent` on a base type returns the attached derived component. `Intensity` and `AttenuationRadius` (option types) require naming a derived type such as `sphere_light_component`; on other kinds nothing happens.

### 8. Conditioning interact
- In a derived class, add a condition to `CanInteract<override>(Agent)<decides><reads>`. If you make CanInteract fail, the "Cannot Interact" text itself is not shown (the default text can still appear; to hide it reliably per player, see [Runtime entity construction, prefabs, following, and cleanup](RuntimeEntityConstruction.md), item 3).
- To switch the prompt by state, use `InteractMessage<override>(Agent)<reads><decides>:message`.
- Per-agent cooldown is read and written with `GetRemainingDurationForAgent(Agent)` / `SetRemainingDurationForAgent(Agent, seconds)` of `interactable_cooldown_per_agent` (v43; both are `<transacts>`). It can be set for someone who has not interacted, decreases with time, and writing 0 releases it immediately (in v43.00: set 0 → 5, 4 after one second, set 0 → 0). The old `RemainingDuration` (`[agent]float`) is deprecated. According to the digest, starting a cooldown cancels that person's interact in progress.

### 9. Assets you cannot change from Verse
The engine's built-in basic-shape meshes have no concrete Verse class and their materials cannot be swapped → import a mesh of the same dimensions into the project. Assign material parameters by creating a generated class for the MI (set through typed fields). Make an emissive color glow with values above 1.

### 10. Collision cannot be changed per person
For a one-way footing ("pass through from below and stand on top"), keep the mesh solid and move a player who is rising from directly below onto the top surface with `fort_character.TeleportTo[]`. Pass the current view (`GetGlobalViewTransform().Rotation`) as the rotation so the camera direction does not change.
- `TeleportTo[]` can fail, so check where the player arrived. `SetGlobalTransform` on the character's entity moves the player too. With either one, a destination above the floor can pull the player back (item 1 of [Player teleport, rotation changes and stasis](../04_Gameplay_Platform/TeleportAndStasis.md)).
- If you do write to the entity, the camera direction turns with it (v44.00 release notes). Keep the Rotation from `GetGlobalTransform()` and pass a transform with only Translation changed.
### 11. Whether a mesh is included in NPC navigation (`CanAffectNavigation`, v43)
- `mesh_component.CanAffectNavigation` (`var`, logic). The default is true; writing false at runtime and reading back gives false (v43.00).
- Digest description: the collision of a true mesh affects AI navigation (a collision that stops the pawn is also required). NPCs do not route around a false mesh. It is a server-side value and is not replicated.
- Set it to false on things NPCs do not need to avoid, such as decorative props.
- v44.00 added `(entity).FindPath` (`/Verse.org/Navigation`, `@experimental`), which computes the route itself in Verse. See [Scene Graph Navigation pathfinding](NavigationFindPath.md).

### 12. Custom collision queries do not pick up level StaticMeshes
- When moving with a Scene Graph collision query such as `FindSweepHits`, it hits entities and creative_props, but in v43.10 it passes straight through StaticMesh actors placed in the level.
- It cannot be fixed with settings (as of v43.10): none of these gave any hit: collision profile (BlockAll / OverlapAll / QueryAndPhysics), bGenerateOverlapEvents, bNotifyRigidBodyCollision, CanCharacterStepUpOn, bUseCCD, Movable, adding VerseTagMarkup, the engine's standard StaticMeshActor, or self-imported meshes (convex hull / no simple collision / Complex As Simple).
- Workarounds when replacing everything is too heavy:
  0. Overlay, at the same transform, an entity that has a mesh_component with the same mesh on the StaticMesh you want to detect (keep the original). A self-imported mesh can also be used as a Verse mesh component and is hit (v43.10).
  1. Leave it to the engine's character movement (give it a velocity, etc.). Terrain and StaticMeshes are both hit.
  2. Enclose the movable area with entity boxes (half-size on the world axes), clamp the destination into the box at every step, and zero only the velocity in the direction pressed against it. Overlapping boxes may be combined.
- Ignore **all** objects overlapping at the start (if you ignore only one when there are two or more, it keeps hitting them alternately and cannot move; v43.10). However, a step that ignores overlaps can pass through the floor, so search for the ground directly below separately every frame and do not let it go below "ground + gap".
- Changing a default value does not affect fields that are overridden by placement or by the prefab.

### 13. An entity's name cannot be read at runtime
- Verse cannot read an entity's outliner name (as of v43.10; the v44.00 digest also has no API to read a name).
- From v44.00, the names of newly created entities / prefabs follow Verse identifier rules (no spaces, no leading digit; release notes (v44.00)). Up to v43.12 there was no identifier rule for names. If you need a name, attach a label component at placement (one that holds the kind as an enum or an `@editable` value). Do not use strings to tell kinds apart.
- If you attach a label to every entity, the level's external files are re-saved in large numbers and show up in the change list.

### 14. Notes from the official docs and release notes
- **Interactable fixes (v44.00)**: usable from too far, never enabled after being disabled before start, not usable when added at runtime ([interactable_component fixes and cautions](InteractableComponentFixes.md)).
- **Pawn entity origin**: v44.00 added an island setting for the origin (Ground or Center). New islands default to Ground (feet), existing islands to Center. Formulas that derive the feet from the character entity position change with this setting.
- **Component classes from assets** are generated only after importing the asset and building Verse (the build needs at least one Verse component). They appear in `Assets.digest.verse`.
- **Entity prefabs (Create Prefab on import)**: when enabled for glTF / USD / FBX / OBJ import (on by default), a prefab keeping the hierarchy is created. **Entity prefabs cannot be re-imported.** If only meshes or textures changed, re-import those assets; if the hierarchy changed, import again to make a new prefab.
- To use a skeletal mesh as a component in a prefab, turn on "Project Settings > Verse > Use Skeletal Meshes as Mesh Components" (it stays in the reference pose).
- The hierarchy also expresses lifetime: destroying an ancestor destroys all descendants. Rotating a prefab hierarchy rotates children around the parent's center.
- Grid snapping is relative to asset size. Making assets 512 UU aligns them with the grid; otherwise fix the pivot or the grid settings.

## Anti-patterns
- Building your own component with the same responsibility as a standard component.
- Designing on the assumption of deriving from a standard component that cannot be inherited.

## Related
- [Casting a ray](Raycast.md)
- [Runtime entity construction, prefabs, following, and cleanup](RuntimeEntityConstruction.md)
- [Attaching several components of the same base to one entity](OneComponentPerBasePerEntity.md)
- [Designing area detection](VolumeZoneDesign.md)
- [Scene Graph Navigation pathfinding](NavigationFindPath.md)
- [Component lifecycle](ComponentLifecycle.md)
