# navigation_path

> Summary: The path one `FindPath` call found. Its segments never change; each call returns a new instance.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Navigation`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# The path one `FindPath` call found. Its segments never change; each call returns a new instance.
navigation_path<public> := class<epic_internal>:
    @experimental
    @available {MinUploadedAtFNVersion := 4400}
    # `true` when the path ends at `DestinationPosition`; `false` when it ends at the reachable point closest to it.
    CanReachDestination<public>:logic

    @experimental
    @available {MinUploadedAtFNVersion := 4400}
    # The path's segments, from `StartPosition` to `DestinationPosition`, or to the closest reachable point when the path is partial; each starts where the previous one ends. One segment when both are the same point.
    Segments<public>:[]navigation_path_segment

    @experimental
    @available {MinUploadedAtFNVersion := 4400}
    # Fires once, with no value, when the world along this path changes, for example when a wall is built across it. An `Await` or `Subscribe` that starts after it fired receives nothing; use `IsStale`.
    StaleEvent<public>:listenable(tuple()) = external {}

    @available {MinUploadedAtFNVersion := 4400}
    @experimental
    # Succeeds if the world along this path changed after the path was found, so the path may be out of date and a new `FindPath` call may return a different one. This is when `StaleEvent` fires. Fails if nothing along the path has changed yet.
    IsStale<public>()<transacts><decides>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CanReachDestination` | `CanReachDestination<public>:logic` | `true` when the path ends at `DestinationPosition`; `false` when it ends at the reachable point closest to it. |
| `Segments` | `Segments<public>:[]navigation_path_segment` | The path's segments, from `StartPosition` to `DestinationPosition`, or to the closest reachable point when the path is partial; each starts where the previous o |
| `StaleEvent` | `StaleEvent<public>:listenable(tuple()) = external {}` | Fires once, with no value, when the world along this path changes, for example when a wall is built across it. An `Await` or `Subscribe` that starts after it fi |

## Functions
| Function | Description (digest) |
| --- | --- |
| [IsStale](IsStale.md) | Succeeds if the world along this path changed after the path was found, so the path may be out of date and a new `FindPa |

## Behavior in the editor
(Unverified)

## Specification
- UEFN editor record: when start and destination are the same point, with `segs=1 reach=true stale=f` the start and end of the segment had the same coordinates.
- In a level without a navmesh, `FindPath` did not succeed (UEFN editor record: `start_non_navigable`), so there is no record of seeing a path with `CanReachDestination` false in the editor.

## Example
```verse
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

# 経路の長さ（線分の数）。見つからなければ -1
Count(Mover:entity, From:vector3, To:vector3):int =
    Result := Mover.FindPath(From, To)
    if (Path := Result.GetSuccess[]):
        Path.Segments.Length
    else:
        -1
```
