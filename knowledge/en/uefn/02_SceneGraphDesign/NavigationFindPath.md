# Scene Graph Navigation pathfinding (FindPath; experimental in v44.00)

> Summary: The declarations of `(entity).FindPath` in `/Verse.org/Navigation`, added in v44.00, and what to watch for when using it. It only returns a path (a list of segments) in the same frame and does not move the entity. When the world changes the path goes stale (`StaleEvent` / `IsStale`). In v44.00 it is `@experimental` and cannot be used in an island you publish.
> Applies to: UEFN v44.00 | Confidence: Official docs (the v44.00 digest declarations and release notes; runtime behaviour was not checked)

## Problem / Background
- To move something other than an NPC (an entity you move yourself) around obstacles, you had to build the path yourself.
- v44.00 added `FindPath`, which computes a path from navigation data (`@available{MinUploadedAtFNVersion := 4400}`, `@experimental`). `/Verse.org/Navigation` did not exist in UEFN up to v43.12.

## Solution

### 1. Declarations (digest (v44.00))
| Declaration | Meaning |
|---|---|
| `(Instigator:entity).FindPath<public>(StartPosition:vector3, DestinationPosition:vector3)<transacts>:result(navigation_path, navigation_path_error)` | Positions are world coordinates (cm, `/Verse.org/SpatialMath`). Returns a path, or the reason none was found |
| `navigation_path` | `CanReachDestination:logic` (if false, a partial path to the reachable point closest to the destination), `Segments:[]navigation_path_segment` (in order from the start; each segment's end is the next one's start; if start and end are the same it is one segment), `StaleEvent:listenable(tuple())`, `IsStale()<decides>` |
| `navigation_path_segment` | `Start` / `End:navigation_point` (`Position:vector3`) |
| `navigation_path_error` (`<castable>`, abstract) | Derived classes by reason: `navigation_path_invalid_instigator_error` (no Instigator, or outside the scene), `navigation_path_start_non_navigable_error`, `navigation_path_destination_non_navigable_error` |

### 2. Usage notes
- `FindPath` only returns a path and does not move the entity (release notes (v44.00)). Moving is up to your own movement code (`SetGlobalTransform`, keyframed movement and so on).
- Each call returns a new path instance whose contents do not change. When the world changes, for example a wall is built along the way, `StaleEvent` fires once. Starting an Await / Subscribe after it has fired receives nothing, so in a movement loop check `IsStale[]` and call `FindPath` again when it is stale.
- Ground paths only (release notes (v44.00)). It cannot be used for things that fly or swim.
- A path is returned even when `CanReachDestination` is false, so always check whether the destination was reached.
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Navigation }

path_follower_component<public> := class<final_super>(component):
    @editable
    GoalEntity:?entity = false

    # Your own movement code (a plain wait stands in for it here)
    MoveTo(Mover:entity, Position:vector3)<suspends>:void =
        Sleep(0.1)

    # Compute a path and follow the end of each segment in order. If it goes stale, return false and let the caller compute it again
    FollowPath(Mover:entity, Goal:vector3)<suspends>:logic =
        Result := Mover.FindPath(Mover.GetGlobalTransform().Translation, Goal)
        if (Path := Result.GetSuccess[]):
            for (Segment : Path.Segments):
                if (Path.IsStale[]) then return false
                MoveTo(Mover, Segment.End.Position)
            return Path.CanReachDestination
        false

    # Caller: keep recomputing until the goal is reached
    OnSimulate<override>()<suspends>:void =
        if (Target := GoalEntity?):
            loop:
                Reached := FollowPath(Entity, Target.GetGlobalTransform().Translation)
                if (Reached?):
                    break
                Sleep(0.5)
```
(type-checked, v44.00)
- A mesh whose `mesh_component.CanAffectNavigation` is false has no effect on navigation (step 11 of [SceneGraphApiConstraints](SceneGraphApiConstraints.md)). If a path goes straight through a mesh, suspect this value (whether it also affects `FindPath` was not checked in v44.00; unverified).

## Anti-patterns
- Building movement on `FindPath` in a published island (experimental in v44.00).
- Continuing to use a path once computed even after the world changes (not checking `IsStale`).
- Starting to Await `StaleEvent` some time after the path was computed (it will not arrive if it already fired).

## Related
- [SceneGraphApiConstraints](SceneGraphApiConstraints.md)
- [ConcurrencyGuards](ConcurrencyGuards.md)
