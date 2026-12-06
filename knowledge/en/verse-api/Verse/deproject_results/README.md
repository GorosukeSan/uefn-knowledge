# deproject_results

> Summary: Holds the world-space ray produced by deprojecting a viewport coordinate.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Input`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
# Holds the world-space ray produced by deprojecting a viewport coordinate.
deproject_results<native><public> := struct:
```

- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Origin` | `Origin<native>:(/Verse.org/SpatialMath:)vector3` | World space position of the camera (the ray's origin). This is the camera eye point, not the near plane — a trace starting here may intersect geometry between t |
| `Direction` | `Direction<native>:(/Verse.org/SpatialMath:)vector3` | Normalized world space direction vector of the ray, pointing from the camera through the given viewport coordinate into the scene. |
