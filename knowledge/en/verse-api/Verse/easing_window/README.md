# easing_window

> Summary: An easing function combined with a relative time window
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# An easing function combined with a relative time window
easing_window<native><public> := struct<concrete>:
```

- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Easing` | `(/Verse.org/SceneGraph/easing_window:)Easing<native>:type {_(:float)<reads>:float} = external {}` | Easing function to apply |
| `Duration` `@editable` | `Duration<native>:float = external {}` | Duration of the easing window in seconds |
| `Offset` `@editable` | `Offset<native>:float = external {}` | Offset of the easing window in seconds The offset allows the window to be moved later or earlier relative to the easing modifier’s internal timeline. For exampl |

## Notes
- Experimental (`@experimental`) feature.
