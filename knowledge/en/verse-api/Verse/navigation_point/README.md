# navigation_point

> Summary: A place where a path segment starts or ends.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Navigation`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# A place where a path segment starts or ends.
navigation_point<public> := class<unique><castable><epic_internal>:
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Position` | `Position<public>:(/Verse.org/SpatialMath:)vector3` | The point's world position, in centimeters. |

## Behavior in the editor
(Unverified)
