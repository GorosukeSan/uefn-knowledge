# navigation_point

> Summary: A point at the end of a path segment. `Position` gives its world position in centimeters.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Navigation`

## How to use it
`Start` and `End` of a [navigation_path_segment](../navigation_path_segment/README.md) have this type. `Position` is its only value, so read it in one go with `Segment.End.Position`.

The start position passed to `FindPath` came back unchanged as the first point (v44.00). It is not snapped to the floor, so pass the position at the feet if you want to follow the path without fixing the height.

It is `@experimental`, so you cannot use it in a published island.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# A place where a path segment starts or ends.
navigation_point<public> := class<unique><castable><epic_internal>:
    @experimental
    @available {MinUploadedAtFNVersion := 4400}
    # The point's world position, in centimeters.
    Position<public>:(/Verse.org/SpatialMath:)vector3
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Position` | `vector3` | World position in centimeters |

## Related
- [navigation_path](../navigation_path/README.md)
