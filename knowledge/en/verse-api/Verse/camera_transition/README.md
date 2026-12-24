# camera_transition

> Summary: How one camera blends into another, and for how many seconds.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Return it from an override of `GetEnterTransition` or `GetExitTransition` of [camera_component](../camera_component/README.md). You do not pass it to `AddCamera[]`.

## How to use it
Set `Blend` to one of these.

| `Blend` | How it switches |
| --- | --- |
| `camera_mode_blend_pop{}` | Cuts instantly |
| `camera_mode_blend_linear{}` | Moves at a constant speed |
| `camera_mode_blend_smoothstep{}` | Starts and ends slowly |
| `camera_mode_blend_smootherstep{}` | Starts and ends even more softly than smoothstep |
| [camera_mode_blend_orbit](../camera_mode_blend_orbit/README.md) | Swings around the camera's pivot point |

```verse
# Returned from GetEnterTransition
camera_transition{Blend := camera_mode_blend_smoothstep{}, Duration := 0.8}
```

`pop` works well to mark a new scene, and `smoothstep` to show the same place from another angle.

## Behavior and notes
- A plain `camera_transition{}` is `linear` for 0.2 seconds (v44.00).
- `Duration` accepts negative values as they are (v44.00). If it comes from an `@editable`, limit that to 0 or more.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Controls how a camera mode transitions to another.
camera_transition<native><public> := class<concrete>:
    @editable
    # Controls how the camera transition blends between the outgoing camera and incoming camera.
    Blend<native><public>:camera_mode_blend = external {}

    @editable
    # Sets the duration of the camera transition, in seconds.
    Duration<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Blend` `@editable` | `camera_mode_blend` | How the two cameras are blended. |
| `Duration` `@editable` | `float` | How long the switch takes, in seconds. |

## Related
- [camera_component](../camera_component/README.md)
