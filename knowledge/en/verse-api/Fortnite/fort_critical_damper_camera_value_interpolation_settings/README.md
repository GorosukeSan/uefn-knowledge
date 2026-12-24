# fort_critical_damper_camera_value_interpolation_settings

> Summary: Settings that chase the target fast at first and ease in as it gets close, without overshooting. This motion is called critical damping.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/SceneGraphCameras`

## When to use it
This is the first choice for giving a follow camera a natural lag. One number, `DampingFactor`, takes it from snappy to relaxed.

## How to use it
```verse
# Catch up quickly
BoomLengthInterpolationSettings := fort_critical_damper_camera_value_interpolation_settings{DampingFactor := 10.0}
```

A larger `DampingFactor` catches up sooner. In v44.00, after moving a boom arm's target 500 cm, `10.0` took about 1 second and `3.0` nearly 2 seconds.

## Behavior and notes
- Left out, it is `1.0`, which is quite slow. The setting a boom arm starts with is `5.0` (v44.00).
- A negative value is accepted without an error (v44.00). If the value comes from an `@editable`, limit it to more than 0.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A value interpolator that uses a spring-mass system to converge towards the target value.
fort_critical_damper_camera_value_interpolation_settings<native><public> := class<concrete>(fort_camera_value_interpolation_settings):
    # The damping factor of the spring-mass system.
    DampingFactor<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `DampingFactor` | `float` | How fast it catches up. Larger is faster. |

## Related
- [Comparison of the kinds](../fort_boom_arm_camera_modifier/README.md)
