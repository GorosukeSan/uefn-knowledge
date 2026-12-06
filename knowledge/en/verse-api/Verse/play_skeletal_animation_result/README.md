# play_skeletal_animation_result

> Summary: play_skeletal_animation_result
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
play_skeletal_animation_result<public> := struct<epic_internal>:
```

- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Animation` | `Animation:skeletal_animation` | The skeletal_animation that was played |
| `Easeable` | `Easeable:easeable` | An easeable interface used to control blending |

## Notes
- Experimental (`@experimental`) feature. Cannot be used directly from user code because of `<epic_internal>`.
