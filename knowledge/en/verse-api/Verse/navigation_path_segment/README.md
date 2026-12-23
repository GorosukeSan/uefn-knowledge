# navigation_path_segment

> Summary: One segment of a path, from `Start` to `End`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Navigation`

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

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Start` | `Start<public>:navigation_point` | Where this segment starts. |
| `End` | `End<public>:navigation_point` | Where this segment ends. |

## Behavior in the editor
(Unverified)

## Specification
- UEFN editor record: when start and destination are the same point, with `segs=1` the start and end have the same coordinates (`L=-3.28, U=102.85, F=-245.80`).

## Example
```verse
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

Length(S:navigation_path_segment):float =
    Distance(S.Start.Position, S.End.Position)
```
