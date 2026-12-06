# fort_boom_arm_camera_modifier

> Summary: Camera modifier that can rotate the camera in yaw and pitch based on player input.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/SceneGraphCameras`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that can rotate the camera in yaw and pitch based on player input.
fort_boom_arm_camera_modifier<native><public> := class<concrete>(camera_modifier):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `BoomOffset` `@editable` | `var BoomOffset<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | The offset of the boom. Rotation occurs at the base (i.e. before the offset). |
| `MaxForwardInterpolationFactor` `@editable` | `var MaxForwardInterpolationFactor<native><public>:float = external {}` | The maximum amount of forward movement the interpolator can introduce, expressed as a factor of the default boom length. If the value is less than 0.0 then ther |
| `MaxBackwardInterpolationFactor` `@editable` | `var MaxBackwardInterpolationFactor<native><public>:float = external {}` | The maximum amount of backward movement the interpolator can introduce, expressed as a factor of the default boom length. If the value is less than 0.0 then the |
| `IsRotationAdditive` `@editable` | `IsRotationAdditive<native><public>:logic = external {}` | If true, the boom arm's rotation will add to the existing rotation instead of being absolute. |
| `AutoRotateSettings` `@editable` | `AutoRotateSettings<native><public>:fort_auto_rotate_camera_modifier_settings = external {}` | Auto rotation settings |
| `BoomLengthInterpolationSettings` `@editable` | `BoomLengthInterpolationSettings<native><public>:fort_camera_value_interpolation_settings = external {}` | Interpolation settings to use for changing the boom length based on its pivot's movements. |
