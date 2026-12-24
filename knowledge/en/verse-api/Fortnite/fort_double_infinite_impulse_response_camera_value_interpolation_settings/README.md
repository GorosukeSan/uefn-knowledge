# fort_double_infinite_impulse_response_camera_value_interpolation_settings

> Summary: Smooths the value with a double filter, so it moves very slowly. There is nothing to adjust.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/SceneGraphCameras`

## When to use it
It suits scenes where the camera should hardly move. To choose how long catching up takes, use [fort_critical_damper_camera_value_interpolation_settings](../fort_critical_damper_camera_value_interpolation_settings/README.md).

## How to use it
```verse
BoomLengthInterpolationSettings := fort_double_infinite_impulse_response_camera_value_interpolation_settings{}
```

## Behavior and notes
- In v44.00, after moving a boom arm's target 500 cm, the camera moved only about 20 cm in 2 seconds. It does not suit following a target that moves around.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Double infinite impulse response filter interpolator.
fort_double_infinite_impulse_response_camera_value_interpolation_settings<public> := class<concrete>(fort_camera_value_interpolation_settings):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Related
- [fort_infinite_impulse_response_camera_value_interpolation_settings](../fort_infinite_impulse_response_camera_value_interpolation_settings/README.md)
- [Comparison of the kinds](../fort_boom_arm_camera_modifier/README.md)
