# play_skeletal_animation_result

> Summary: The return value of `PlaySkeletalAnimation[]`. Keep it to stop the animation later. It is experimental and cannot be used in a published island.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Use it when you decide when an animation ends, for example while a character sits or until someone talks to it. If it simply plays to the end, you can ignore it.

## How to use it
(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Returns smoothly to the normal pose when Interrupted is signaled
PlayUntil<public>(Actor:entity, Idle:skeletal_animation, Interrupted:event())<suspends>:void =
    if (Playing := Actor.PlaySkeletalAnimation[Idle]):
        Interrupted.Await()
        Playing.Easeable.EaseOut()
```

## Behavior and notes
- According to the digest, calling `EaseOut()` while it is already ending, or after it has ended, does nothing. You can call it without checking first.
- Set the blend time with `EaseOutWindow` when you play the animation, or pass an [easing_window](../easing_window/README.md) to `EaseOut`.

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
| Field | Type | Description |
| --- | --- | --- |
| `Animation` | `skeletal_animation` | The animation that was played. |
| `Easeable` | `easeable` | The handle for ending it. |

## Related
- [skeletal_animation](../skeletal_animation/README.md)
