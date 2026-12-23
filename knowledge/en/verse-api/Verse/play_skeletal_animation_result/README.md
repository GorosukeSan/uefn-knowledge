# play_skeletal_animation_result

> Summary: play_skeletal_animation_result
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
play_skeletal_animation_result<public> := struct<epic_internal>:
    # The skeletal_animation that was played
    Animation:skeletal_animation

    # An easeable interface used to control blending
    Easeable:easeable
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

## Example
```verse
using { /Verse.org/SceneGraph }

Play(E:entity, A:skeletal_animation)<transacts>:void =
    if (R := E.PlaySkeletalAnimation[A]):
        R.Easeable.EaseOut(easing_window{Duration := 1.0})
```
