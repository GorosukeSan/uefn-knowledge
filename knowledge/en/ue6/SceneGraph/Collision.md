# Scene Graph collision: overlap events, overlap and sweep queries, shape pitfalls (UE6)

> Summary: Collision is driven by mesh_component. The public parts are EntityEnteredEvent / EntityExitedEvent and FindOverlapHits / FindSweepHits. collision_profile is not used in any test, collision_capsule Length is the total length including the caps, and the Left extent of collision_box has no effect.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read (rows checked in the editor say so)

## What it does

- There is no dedicated collision component. Collision shapes come from the mesh asset.
- From Verse you can change `Collidable` / `Queryable` / `CanAffectNavigation` on `mesh_component`.
- Physics operations such as velocity, forces and mass are epic_internal and unavailable to users.
- There is no dedicated raycast function.

## How to use it

### Collidable and Queryable

| Collidable | Queryable | Meaning |
|---|---|---|
| true | true | Collides physically and is found by queries |
| true | false | Collides, but is absent from queries and overlap events |
| false | true | Passes through, but is found by queries and overlap events (good for triggers) |
| false | false | Nothing happens |

`Disable` on a `mesh_component` removes its collision altogether.

### A trigger with overlap events

This form has been neither compiled nor run (Unverified).

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

trigger_watch_component<public> := class<final_super>(component):
    var InsideCount<private>:int = 0

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Mesh.Collidable = false
            set Mesh.Queryable = true
            Mesh.EntityEnteredEvent.Subscribe(OnEntered)
            Mesh.EntityExitedEvent.Subscribe(OnExited)

    OnEntered(Other:entity):void =
        set InsideCount += 1

    OnExited(Other:entity):void =
        set InsideCount -= 1
```

`OnExited` does not arrive when the other entity is destroyed, so this count can stay high (see the table below).

### Queries

| Function | Shape used |
|---|---|
| `Entity.FindOverlapHits()` / `(Transform)` | Its own mesh_component shape |
| `Entity.FindOverlapHits(Transform, Volume)` | The given shape |
| `Entity.FindSweepHits(Displacement)` / `(Displacement, Start)` | Moves its own shape |
| `Entity.FindSweepHits(Displacement, Start, Volume)` | Moves the given shape |

- Shapes: `collision_sphere` (`Radius`, default 50), `collision_capsule` (`Radius` 50, `Length` 100), `collision_box` (`Extents` is the half size and must be given), `collision_point` (radius 0). Units are cm.
- Results are `overlap_hit` / `sweep_hit`, read only (users cannot create them). Main fields are `TargetComponent`, `TargetMeshHandle` (4300 and later), and for sweeps `SourceHitDistance`, `ContactPosition`, `ContactNormal`, `ContactFaceNormal`.
- All are `<transacts>`, not failable expressions; no hit means an empty result. An entity not in the scene always gets zero hits.

### Finding the ground below

Sweep a `collision_point` instead of a line (the code as a whole is Unverified; the sweep behaviour was checked in the editor).

```verse
# fragment
FindGroundBelow(E:entity, MaxDistance:float)<transacts>:?vector3 =
    for (Hit : E.FindSweepHits(vector3{Up := -MaxDistance}, E.GetGlobalTransform(), collision_point{})):
        if (Hit.TargetComponent.Entity <> E):
            return option{Hit.ContactPosition}
    return false
```

## How it works

### The two kinds of query

| | Own shape | Given shape (Volume) |
|---|---|---|
| Channel | The mesh asset's collision profile | Always Visibility, all channels Overlap |
| Itself | Excluded (Checked in the editor) | Not excluded; included if it overlaps your own mesh (Checked in the editor) |
| Sweep | Stops at the first Block per shape | Never stops, returns everything by distance (Checked in the editor) |
| Scale | — | The transform's Scale does not change the shape size (Checked in the editor) |

- A query with your own shape needs `mesh_component` and `transform_component` on the entity itself. Child meshes are not used.
- Non-convex (complex only) collision is presumably not used (Unverified).
- The result does not say whether a hit was Block or Overlap.
- Positions moved earlier in the same frame are reflected.
- Results are fixed at the time of the call; moving a target afterwards does not change them (Checked in the editor).

### How overlap events fire

- They are not physics contacts but the difference between each query and the previous one, per entity, once per other entity.
- In one update all Exited fire before all Entered. Order within a kind is not defined.
- Updates run only while there are subscribers.
- Code that subscribes in `OnBeginSimulation` in the usual way runs on the server (and Standalone).

| Situation | Result (Checked in the editor) |
|---|---|
| Already overlapping when subscribing | No Entered |
| `Queryable` set to false | No Exited. Back to true, changes in between are lost |
| `Disable` your mesh while overlapping | No Exited |
| Then `Enable` | Entered fires again for the same entity |
| The other calls `RemoveFromParent` | Exited fires |

No Exited fires when the other entity is **destroyed** (Source-read).

## Pitfalls

1. **`collision_profile` is not used in any test.** Setting it compiles but changes no response. Queries with a given shape also ignore the Volume's `Collidable` / `Queryable`.
2. `collision_channel{}` and `MakeCollisionProfile` are not usable from user code (Standalone-verified).
3. **`collision_capsule.Length` is the total length including the hemispheres** (Checked in the editor). The defaults (radius 50, length 100) are a sphere of radius 50. For a cylinder part of L use `Length := L + 2 * Radius`.
4. **The Left component of `collision_box.Extents` has no effect** (Checked in the editor). If you need thickness along Left, swap axes by rotating. Rotation is honoured (Checked in the editor).
5. In a sphere sweep `ContactNormal` points from the contact point to the sphere centre, while `ContactFaceNormal` is the normal of the target face (Checked in the editor).
6. `collision_box{}` does not compile because `Extents` is required (Standalone-verified).
7. `set Mesh.Queryable = false` inside a failed transaction **does not roll back: both the value and physics stay false** (Checked in the editor).
8. `overlap_hit{}` / `sweep_hit{}` cannot be constructed (Standalone-verified).
9. `TargetMeshHandle.GetComponent[]` fails when the target has no mesh. With the console variable `SceneGraph.GenerateMeshHits` off it always fails (Checked in the editor).
10. `CanAffectNavigation` is not replicated.
11. `SetGlobalTransform` moves even into an overlap (Checked in the editor). Sweep first if it should be stopped.

For debugging, use the console variables `Verse.DebugDraw.ShowSceneTraces` and `Verse.DebugDraw.ShowSceneOverlaps`.

## Related

- [BuiltinComponents](BuiltinComponents.md)
- [Entity](Entity.md)
- [uefn: VolumeZoneDesign](../../uefn/02_SceneGraphDesign/VolumeZoneDesign.md)
