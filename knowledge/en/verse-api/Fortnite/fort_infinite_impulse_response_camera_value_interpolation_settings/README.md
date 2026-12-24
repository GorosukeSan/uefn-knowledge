# fort_infinite_impulse_response_camera_value_interpolation_settings

> Summary: Smooths the value with a filter. There is nothing to adjust.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/SceneGraphCameras`

## When to use it
Use it for evening out small shakes. To choose how long catching up takes, use [fort_critical_damper_camera_value_interpolation_settings](../fort_critical_damper_camera_value_interpolation_settings/README.md).

## How to use it
```verse
BoomLengthInterpolationSettings := fort_infinite_impulse_response_camera_value_interpolation_settings{}
```

## Behavior and notes
- In v44.00, after moving a boom arm's target 500 cm, the camera was still about 80 cm short after 2 seconds. That is too slow for following a target that moves a lot.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Infinite impulse response filter interpolator.
fort_infinite_impulse_response_camera_value_interpolation_settings<public> := class<concrete>(fort_camera_value_interpolation_settings):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Related
- [fort_double_infinite_impulse_response_camera_value_interpolation_settings](../fort_double_infinite_impulse_response_camera_value_interpolation_settings/README.md)
- [Comparison of the kinds](../fort_boom_arm_camera_modifier/README.md)
