# deproject_results

> Summary: Holds the world-space ray produced by deprojecting a viewport coordinate.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Input`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
# Holds the world-space ray produced by deprojecting a viewport coordinate.
deproject_results<native><public> := struct:
    # World space position of the camera (the ray's origin). This is the camera eye point, not the near plane — a trace starting here may intersect geometry between the camera and the near plane that is not visible on screen. Use collision filtering to ignore the player pawn, or advance the start point along Direction past the near clip distance.
    Origin<native>:(/Verse.org/SpatialMath:)vector3

    # Normalized world space direction vector of the ray, pointing from the camera through the given viewport coordinate into the scene.
    Direction<native>:(/Verse.org/SpatialMath:)vector3
```

- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Origin` | `Origin<native>:(/Verse.org/SpatialMath:)vector3` | World space position of the camera (the ray's origin). This is the camera eye point, not the near plane — a trace starting here may intersect geometry between t |
| `Direction` | `Direction<native>:(/Verse.org/SpatialMath:)vector3` | Normalized world space direction vector of the ray, pointing from the camera through the given viewport coordinate into the scene. |

## Example
```verse
using { /Verse.org/Input }
using { /Verse.org/SpatialMath }

# カメラから 10m 先の点
FarPoint(R:deproject_results):vector3 =
    R.Origin + R.Direction * 1000.0
```
