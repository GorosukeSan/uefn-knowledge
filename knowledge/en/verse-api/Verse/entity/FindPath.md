# entity.FindPath

> Summary: Finds a path for `Instigator` from `StartPosition` to `DestinationPosition`, both world positions in centimeters. Returns the path, or why no path was found.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
@export_metadata {Category := "NavigationRequirements"; Key := "Default"; Value := ""}
# Finds a path for `Instigator` from `StartPosition` to `DestinationPosition`, both world positions in centimeters. Returns the path, or why no path was found.
(Instigator:entity).FindPath<public>(StartPosition:(/Verse.org/SpatialMath:)vector3, DestinationPosition:(/Verse.org/SpatialMath:)vector3)<transacts>:result(navigation_path, navigation_path_error) = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands
- Extension function: call `X.FindPath(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `With the player's entity as Instigator, 400 cm forward from the feet` → `error=start_non_navigable`
- Partially verified (v44.00, in the editor): `An entity whose Instigator is not a character (just created)` → `error=start_non_navigable`
- Partially verified (v44.00, in the editor): `Destination is in the air 50 m up / departure is in the air 50 m up` → `air_dest:error=start_non_navigable air_start:error=start_non_navigable`
- Partially verified (v44.00, in the editor): `Start and destination the same point / 1km away (off the floor)` → `same:ok segs=1 reach=true stale=f [(L=-3.283064,U=102.849461,F=-245.795120)->(L=-3.283064,U=102.849461,F=-245.795120)] far:error=start_non_navigable`

## Specification
- If the start and destination are the same point, there is 1 segment (UEFN editor record: `same:ok segs=1 reach=true stale=f`).
- In a level without a navmesh, it is `start_non_navigable` even with the player entity as Instigator. Passing a just-created entity also gives `start_non_navigable`, not `invalid_instigator`.
- A point in the air (50m up) gives `start_non_navigable` as either start or destination. The same for 1km away (off the floor). `destination_non_navigable` on the destination side has not appeared in the editor.

## Notes
- In a level with no navmesh, even with the player's entity as the Instigator it became `start_non_navigable`. It succeeded only when the start and destination were the same point (segments=1). Even with a non-character entity as the Instigator, `start_non_navigable` was returned instead of `invalid_instigator` (Partially verified (v44.00, in the editor)).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation }

# 経路の終点位置の並びを返す（失敗したら空）
EndPoints(Mover:entity, From:vector3, To:vector3):[]vector3 =
    Result := Mover.FindPath(From, To)
    if (Path := Result.GetSuccess[]):
        for (S : Path.Segments):
            S.End.Position
    else:
        array{}
```
