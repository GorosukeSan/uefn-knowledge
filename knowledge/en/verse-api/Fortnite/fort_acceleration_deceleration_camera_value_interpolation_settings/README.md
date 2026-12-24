# fort_acceleration_deceleration_camera_value_interpolation_settings

> Summary: Speeds up at the start, holds a top speed, then slows down to a stop.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/SceneGraphCameras`

## When to use it
Use it to show the start and stop gently, like a camera on a crane. For a quick chase, [fort_critical_damper_camera_value_interpolation_settings](../fort_critical_damper_camera_value_interpolation_settings/README.md) is easier to tune.

## How to use it
When interpolating a distance, think of the speed in cm/s, and of acceleration and deceleration in cm/s².

```verse
BoomLengthInterpolationSettings := fort_acceleration_deceleration_camera_value_interpolation_settings:
    Acceleration := 500.0
    Deceleration := 500.0
    MaxSpeed := 400.0
```

In v44.00, after moving a boom arm's target 500 cm, these settings caught up in about 2 seconds.

## Behavior and notes
- Always write all three. The defaults are acceleration 1, deceleration 1 and top speed 10 (v44.00), so catching up over 500 cm would take more than 50 seconds.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A value interpolator that first accelerates up to a maximum speed, and then decelerates before reaching the target value.
fort_acceleration_deceleration_camera_value_interpolation_settings<native><public> := class<concrete>(fort_camera_value_interpolation_settings):
    # The acceleration rate at the start of interpolation.
    Acceleration<native><public>:float = external {}

    # The deceleration rate at the end of interpolation.
    Deceleration<native><public>:float = external {}

    # The maximum speed reachable during interpolation.
    MaxSpeed<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Acceleration` | `float` | Acceleration at the start. |
| `Deceleration` | `float` | Deceleration before stopping. |
| `MaxSpeed` | `float` | Top speed on the way. |

## Related
- [Comparison of the kinds](../fort_boom_arm_camera_modifier/README.md)
