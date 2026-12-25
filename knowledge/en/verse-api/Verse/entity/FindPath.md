# entity.FindPath

> Summary: Finds a walkable path between two points around obstacles. Use it to route an entity you move yourself, as opposed to an NPC. It only returns the path; it does not move the entity.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Navigation }

# Goes on a moving entity. Checks in advance whether it can walk to Goal
path_planner_component<public> := class<final_super>(component):
    # Returns the points to pass through, only if the path reaches Goal
    PlanRoute<public>(Goal:vector3)<transacts><decides>:[]vector3 =
        Start := Entity.GetGlobalTransform().Translation
        Result := Entity.FindPath(Start, Goal)
        Path := Result.GetSuccess[]
        Path.CanReachDestination?
        for (Segment : Path.Segments):
            Segment.End.Position
```

Read the path with `GetSuccess[]` and the reason for failure with `GetError[]`. `Segments` are line segments in order from the start, so following each `End.Position` leads toward the destination.

`CanReachDestination?` is part of the condition because a path that only leads part of the way can be returned when the destination is out of reach.

## Behavior and notes
Nothing can be found in a level without a navmesh. In v44.00, even a point 400 cm in front of the player's feet gave `navigation_path_start_non_navigable_error`. If you get this error while there is a floor, suspect the navmesh first.

The name of the error does not prove that the start point is the problem. In that same level, a destination 50 m up in the air and an `Instigator` that was not a character gave the same error.

A path describes the moment it was found. It does not change when a wall appears later, so check `IsStale[]` and search again.

It is marked `@experimental`, so it cannot be used in a published island. [Scene Graph Navigation pathfinding](../../../uefn/02_SceneGraphDesign/NavigationFindPath.md) shows how to move along a path.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
@export_metadata {Category := "NavigationRequirements"; Key := "Default"; Value := ""}
# Finds a path for `Instigator` from `StartPosition` to `DestinationPosition`, both world positions in centimeters. Returns the path, or why no path was found.
(Instigator:entity).FindPath<public>(StartPosition:(/Verse.org/SpatialMath:)vector3, DestinationPosition:(/Verse.org/SpatialMath:)vector3)<transacts>:result(navigation_path, navigation_path_error) = external {}
```
