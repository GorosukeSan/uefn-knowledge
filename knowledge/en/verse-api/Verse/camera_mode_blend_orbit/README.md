# camera_mode_blend_orbit

> Summary: A blend that swings around the camera's pivot point.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Use it to show the same target from another angle, such as moving from behind a character to the front.

## How to use it
Put another blend in `DrivingBlend` to shape the speed of the swing.

```verse
# Starts and stops gently
Orbit := camera_mode_blend_orbit{DrivingBlend := camera_mode_blend_smoothstep{}}
camera_transition{Blend := Orbit, Duration := 1.2}
```

Left out, `DrivingBlend` is `camera_mode_blend_linear` (v44.00).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Camera mode blend that attempts to orbit around the camera's pivot point.
camera_mode_blend_orbit<native><public> := class<concrete>(camera_mode_blend):
    # The underlying blend used by the orbit blend. This controls how the interpolation is performed during the orbit blend.
    DrivingBlend<native><public>:camera_mode_blend = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `DrivingBlend` | `camera_mode_blend` | The blend that sets how the swing progresses. |

## Related
- [camera_transition](../camera_transition/README.md)
