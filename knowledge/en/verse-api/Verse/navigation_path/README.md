# navigation_path

> Summary: The path that `FindPath` found. It holds the segments in walking order and whether the path reaches the destination.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Navigation`

## When to use it
You receive one when you want an `entity` you move yourself to walk around obstacles. [FindPath](../entity/FindPath.md) is the only way to get it: take it out of the returned `result` with `GetSuccess[]`. If you only need an NPC to walk, `NavigateTo` on [npc_actions_component](../../Fortnite/npc_actions_component/README.md) does it without a path of your own.

## How to use it
This component measures the walking distance to a goal and measures again as soon as the world along the way changes.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Navigation }

# Attach to the entity that moves
route_length_component<public> := class<final_super>(component):
    @editable
    GoalEntity:?entity = false

    OnSimulate<override>()<suspends>:void =
        if (Goal := GoalEntity?):
            loop:
                Start := Entity.GetGlobalTransform().Translation
                Result := Entity.FindPath(Start, Goal.GetGlobalTransform().Translation)
                if (Path := Result.GetSuccess[]):
                    ShowRoute(Path)
                    # Wait until the world changes or 5 seconds pass
                    race:
                        Path.StaleEvent.Await()
                        Sleep(5.0)
                else:
                    Sleep(5.0)

    ShowRoute(Path:navigation_path):void =
        var Total:float = 0.0
        for (Segment : Path.Segments):
            set Total += Distance(Segment.Start.Position, Segment.End.Position)
        if (Path.CanReachDestination?):
            Print("{Total} cm to the goal")
        else:
            Print("{Total} cm, but it stops short of the goal")
```

`Segments` run from the start point in order, and each `End` is the next `Start`. Add up the lengths for the walking distance, or visit each `End.Position` in turn to follow the path.

The `Await` on `StaleEvent` begins right after the path arrives. The event fires only once, so waiting after it has fired never finishes. If you check after doing some movement, test whether `IsStale[]` succeeds instead.

## Behavior and notes
- `FindPath` still succeeds when `CanReachDestination` is `false`. The path then ends at the reachable point closest to the destination, so check it before you assume the mover arrives.
- When the start and the destination are the same point, there is a single segment whose two ends match (v44.00).
- A path never changes after you get it. When it goes stale, call `FindPath` again and use the new one.
- It is `@experimental`, so you cannot use it in a published island.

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

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `CanReachDestination` | `logic` | `true` when the path ends at the destination, `false` when it stops short |
| `Segments` | `[]navigation_path_segment` | The segments in walking order |
| `StaleEvent` | `listenable(tuple())` | Fires once when the world along the path changes |

## Functions
| Function | Description |
| --- | --- |
| `IsStale` | Succeeds if the world along the path has changed since the path was found |

## Related
- [navigation_path_error](../navigation_path_error/README.md)
- [Scene Graph Navigation pathfinding](../../../uefn/02_SceneGraphDesign/NavigationFindPath.md)
