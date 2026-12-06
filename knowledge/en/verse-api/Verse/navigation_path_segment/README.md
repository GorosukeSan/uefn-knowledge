# navigation_path_segment

> Summary: One segment of a path, from `Start` to `End`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Navigation`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# One segment of a path, from `Start` to `End`.
navigation_path_segment<public> := class<unique><castable><epic_internal>:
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
