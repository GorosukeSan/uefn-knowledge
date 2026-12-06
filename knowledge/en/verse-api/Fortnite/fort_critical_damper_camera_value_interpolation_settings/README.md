# fort_critical_damper_camera_value_interpolation_settings

> Summary: A value interpolator that uses a spring-mass system to converge towards the target value.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/SceneGraphCameras`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A value interpolator that uses a spring-mass system to converge towards the target value.
fort_critical_damper_camera_value_interpolation_settings<native><public> := class<concrete>(fort_camera_value_interpolation_settings):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `DampingFactor` | `DampingFactor<native><public>:float = external {}` | The damping factor of the spring-mass system. |
