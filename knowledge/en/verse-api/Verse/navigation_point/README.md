# navigation_point

> Summary: A place where a path segment starts or ends.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Navigation`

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

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Position` | `Position<public>:(/Verse.org/SpatialMath:)vector3` | The point's world position, in centimeters. |

## Behavior in the editor
(Unverified)

## Specification
- UEFN editor record: `Position` of the start point is `(L=-3.283064, U=102.849461, F=-245.795120)`. The input position appears as is in `Position` of the start and end points.

## Example
```verse
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

Up(P:navigation_point):float =
    P.Position.Up
```
