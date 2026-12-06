# fort_acceleration_deceleration_camera_value_interpolation_settings

> Summary: A value interpolator that first accelerates up to a maximum speed, and then decelerates before reaching the target value.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/SceneGraphCameras`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A value interpolator that first accelerates up to a maximum speed, and then decelerates before reaching the target value.
fort_acceleration_deceleration_camera_value_interpolation_settings<native><public> := class<concrete>(fort_camera_value_interpolation_settings):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Acceleration` | `Acceleration<native><public>:float = external {}` | The acceleration rate at the start of interpolation. |
| `Deceleration` | `Deceleration<native><public>:float = external {}` | The deceleration rate at the end of interpolation. |
| `MaxSpeed` | `MaxSpeed<native><public>:float = external {}` | The maximum speed reachable during interpolation. |
