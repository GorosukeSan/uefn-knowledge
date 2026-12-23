# Built-in components: what you can do and what you cannot use (UE6)

> Summary: final_super marks a key type, a class marked epic_internal cannot be constructed or subclassed, and experimental is not available for normal publishing. Public members and caveats of transform_component, mesh_component, lights and keyframed_movement_component. There is no collision_component.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

## What it does

These are the components provided by the engine. Three markers in a declaration tell you what a user can do.

| Marker | Meaning |
|---|---|
| `<final_super>` | Key type: one per entity ([Component](Component.md)) |
| `class<epic_internal>` | Even if the name is visible, users cannot subclass or construct it |
| `@experimental` | Experimental; do not assume it works in a published build |

## How to use it

| Class | Notes |
|---|---|
| `transform_component` | Position, rotation, scale |
| `mesh_component` | The type is epic_internal. What you use is a class derived from a mesh asset ([ProjectSetup](ProjectSetup.md)) |
| Classes derived from `light_component` | spot / rect / sphere / capsule / directional; one per entity |
| `keyframed_movement_component` | Keyframed movement |
| `sound_component`, `particle_system_component` | `Play` / `Stop`; the types are epic_internal |
| `rarity_component`, `stackable_component`, `icon_component` | Item related |
| `occupancy_component` | Declared for v44.00 and later conditions |
| `text_display_component` | Deprecated; use `/Verse.org/SceneGraph/UI` |

### transform

- Has `GlobalTransform`, `LocalTransform` and `Origin`.
- `GetGlobalTransform` returns the value of the nearest parent with a transform if there is no transform_component.
- `SetGlobalTransform` creates a transform_component if there is none.

### mesh

- Has `Collidable` / `Queryable` / `Visible` / `CanAffectNavigation`.
- Has `EntityEnteredEvent` / `EntityExitedEvent`, which stop when `Queryable` is false. See [Collision](Collision.md).

### keyframed_movement

`SetKeyframes`, `Play` / `Pause` / `Stop`, `FinishedEvent` and so on. Playback is oneshot / loop / pingpong; easing is linear / ease / ease_in / ease_out / ease_in_out.

Lift by 2 m and go back and forth (Unverified):

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

lift_component<public> := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            Up := keyframed_movement_delta:
                Transform := transform{Translation := vector3{Up := 200.0}, Scale := vector3{Forward := 0.0, Left := 0.0, Up := 0.0}}
                Duration := 2.0
            Mover.SetKeyframes(array{Up}, pingpong_keyframed_movement_playback_mode{})
            Mover.Play()
```

## How it works

- A keyframe's `Transform` is a **delta**. `Scale` defaults to 0, and 0 means "no change".
- There is no separate `skeletal_mesh_component` type. In a plugin with Verse asset reflection and Scene Graph animation enabled, a skeletal mesh becomes a class derived from `mesh_component` and an anim sequence becomes an animation class, playable with `Entity.PlaySkeletalAnimation[...]` (Checked in the editor). It did not work in Standalone PIE; a dedicated server was needed (Checked in the editor).

## Pitfalls

- There is no `collision_component`. Collision is `mesh_component` plus query shapes (`collision_volume`).
- To change the kind of light, remove the current one first.
- `physics_component` and `capsule_mesh_component` are experimental and epic_internal.

## Related

- [Collision](Collision.md)
- [UEFN_Diff](UEFN_Diff.md)
