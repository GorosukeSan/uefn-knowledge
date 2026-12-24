# fort_camera_value_interpolation_settings

> Summary: The base class for the settings that decide how a camera value catches up with its target.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/SceneGraphCameras`

## When to use it
It is the type of `BoomLengthInterpolationSettings` on [fort_boom_arm_camera_modifier](../fort_boom_arm_camera_modifier/README.md), and of `PushInterpolationSettings` and `PullInterpolationSettings` on [fort_collision_push_camera_modifier](../fort_collision_push_camera_modifier/README.md). What you pass is one of the classes derived from it.

| How it catches up | Type |
| --- | --- |
| Switches at once | [fort_pop_value_camera_value_interpolation_settings](../fort_pop_value_camera_value_interpolation_settings/README.md) |
| Chases fast, then eases in | [fort_critical_damper_camera_value_interpolation_settings](../fort_critical_damper_camera_value_interpolation_settings/README.md) |
| Speeds up, holds a top speed, slows down | [fort_acceleration_deceleration_camera_value_interpolation_settings](../fort_acceleration_deceleration_camera_value_interpolation_settings/README.md) |
| Smooths with a filter (nothing to adjust) | [fort_infinite_impulse_response_camera_value_interpolation_settings](../fort_infinite_impulse_response_camera_value_interpolation_settings/README.md), [fort_double_infinite_impulse_response_camera_value_interpolation_settings](../fort_double_infinite_impulse_response_camera_value_interpolation_settings/README.md) |

If unsure, start with `fort_critical_damper_camera_value_interpolation_settings`, which you tune with a single number.

## How to use it
```verse
fort_boom_arm_camera_modifier:
    BoomOffset := vector3{Forward := -500.0}
    BoomLengthInterpolationSettings := fort_critical_damper_camera_value_interpolation_settings{DampingFactor := 8.0}
```

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A camera value interpolator allows a camera modifier to control how a given value is interpolated to a given target.
fort_camera_value_interpolation_settings<native><public> := class<concrete>:
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Related
- [Comparison of the kinds](../fort_boom_arm_camera_modifier/README.md)
