# Making an invisible wall (Queryable decides whether people are blocked)

> Summary: For when you place a collision_box and people walk through it, or you set Collidable to false and they still bump into the mesh.
> Applies to: UEFN v44.10 | Confidence: Verified (the difference between Collidable and Queryable; collision shapes cannot be stood on). The sample code is type-checked only and was not run in UEFN in this form

## Problem / Background
Only `mesh_component` lets people stand on, bump into or be pushed by something. Collision shapes such as `collision_box` are just shapes you pass to query functions.

## Solution

### Sample
(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Attach to an entity with a mesh such as a cube. An invisible wall that appears and disappears
blinking_wall_component<public> := class<final_super>(component):
    @editable
    ClosedSeconds:float = 4.0

    @editable
    OpenSeconds:float = 2.0

    OnSimulate<override>()<suspends>:void =
        if (Wall := Entity.GetComponent[mesh_component]):
            # Put the wall back when this ends
            defer:
                set Wall.Visible = true
                set Wall.Queryable = true
            set Wall.Visible = false
            loop:
                # Queryable decides whether people are blocked
                set Wall.Queryable = true
                Sleep(ClosedSeconds)
                set Wall.Queryable = false
                Sleep(OpenSeconds)
```

This component shows an invisible wall for 4 seconds and removes it for 2 seconds, over and over. The wall is a mesh; with `Visible` set to false it is hidden but still solid.

To let people through, set `Queryable` to false. The name suggests turning off `Collidable`, but with only `Collidable` false people are still blocked.

### How to place it
1. Place an entity with a `cube` mesh and scale it to the size of the wall.
2. Attach `blinking_wall_component` to it.
3. Set the closed and open times with ClosedSeconds and OpenSeconds.

### Which to use
| Goal | Use |
|---|---|
| Stand on, block or push people | A mesh (`cube`, `sphere`, your own) |
| Invisible wall or floor | The mesh's `Visible = false` |
| Get enter and exit notifications | The mesh's `EntityEnteredEvent` / `EntityExitedEvent` |
| Check who is at a place right now | `FindOverlapHits` with a shape such as `collision_box` |
| Check what is ahead | `FindSweepHits` with the same shapes |

### Collidable and Queryable
| Collidable | Queryable | A player dropped from above |
|---|---|---|
| true | true | Stands on it |
| false | true | Stands on it |
| true | false | Falls through |
| false | false | Falls through |

Pushing people with a moving wall behaved the same: they passed through only when `Queryable` was false. A mesh after `Disable()` is also passable. A floor presented to nobody (`SetPresentableToPlayers(option{array{}})`) can still be stood on.

On `cube`, `sphere`, `cylinder`, `cone` and `plane`, a player dropped on top was treated as standing on the ground.

### Collision shapes are not walls
Placing a `collision_box` under a player's feet does not hold them; they fall. Another `FindOverlapHits` does not find it either.

Changing the `TargetVolume` you get from a hit result does not change the original floor. Treat it as a copy of the query result.

### Variations

#### Passable, but still detect who is inside
(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# No wall: just counts who is inside a sphere right now
sphere_census_component<public> := class<final_super>(component):
    @editable
    RadiusCentimeters:float = 200.0

    @editable
    CheckSeconds:float = 0.5

    OnSimulate<override>()<suspends>:void =
        loop:
            Count := CountPeople()
            Print("Inside: {Count}")
            Sleep(CheckSeconds)

    CountPeople()<transacts>:int =
        Here := Entity.GetGlobalTransform()
        Area := collision_sphere{Radius := RadiusCentimeters}
        People := for:
            Hit : Entity.FindOverlapHits(Here, Area)
            Body := Hit.TargetMeshHandle.GetEntity[]
            Body.GetComponent[possessable_component].Agent?
        do:
            Body
        People.Length
```

A mesh with `Queryable` off is also ignored by `FindOverlapHits` and `EntityEnteredEvent`. To detect without a wall, passing a shape such as a sphere to `FindOverlapHits` is the easy way. A mesh with an overlap collision profile also works.

#### A purely visual mesh
Set `Queryable` to false.

### What was confirmed
- Verified (v44.10, two ways): the `Collidable` / `Queryable` table (standing on a floor, being pushed by a wall); collision shapes cannot be stood on.
- Type-checked (v44.10): the sample code.
- Unverified: the samples as assembled here (switching at runtime, counting people in the sphere), collision with physics objects, custom meshes with a changed collision profile.

## Anti-patterns
- Assuming that creating a `collision_box` makes an invisible wall.
- Setting only `Collidable = false` to let people through.
- Expecting detection from a mesh with `Queryable = false`.

## Related
- [VolumeZoneDesign](VolumeZoneDesign.md)
- [MeshPartHandle](MeshPartHandle.md)
- [mesh_component](../../verse-api/Verse/mesh_component/README.md)
- [FindOverlapHits](../../verse-api/Verse/entity/FindOverlapHits.md)
