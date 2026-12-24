# navigation_path_segment

> Summary: One straight piece of a path, from `Start` to `End`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Navigation`

## How to use it
You get these from `Segments` on a [navigation_path](../navigation_path/README.md). To walk the path, moving to each `End.Position` in turn is enough. You need `Start` as well for the length or direction of a piece, for example to compare it with the next one and slow down before a corner.

(type-checked, v44.10)
```verse
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }

# Direction of a segment. Fails when its length is zero
DirectionOf(Segment:navigation_path_segment)<transacts><decides>:vector3 =
    Delta := Segment.End.Position - Segment.Start.Position
    Delta.Length() > 0.0
    Delta.MakeUnitVector()

# Succeeds when the path turns more than 60 degrees into the next segment
TurnsSharply(Current:navigation_path_segment, Next:navigation_path_segment)<transacts><decides>:void =
    DotProduct(DirectionOf[Current], DirectionOf[Next]) < 0.5
```

## Behavior and notes
When a path starts and ends at the same point, `Start` and `End` have the same coordinates (v44.00). A direction computed from it divides by zero length, so write it in a way that can fail.

It is `@experimental`, so you cannot use it in a published island.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# One segment of a path, from `Start` to `End`.
navigation_path_segment<public> := class<unique><castable><epic_internal>:
    @experimental
    @available {MinUploadedAtFNVersion := 4400}
    # Where this segment starts.
    Start<public>:navigation_point

    @experimental
    @available {MinUploadedAtFNVersion := 4400}
    # Where this segment ends.
    End<public>:navigation_point
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Start` | `navigation_point` | Where the segment starts |
| `End` | `navigation_point` | Where the segment ends, which is where the next one starts |

## Related
- [navigation_path](../navigation_path/README.md)
