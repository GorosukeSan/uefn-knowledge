# fort_dampen_rotation_camera_modifier

> Summary: Camera modifier that smooths the camera's rotation using a critically damped spring. Each axis is damped independently, so a camera can ease into a new yaw while pitching immediately. A damping factor of zero leaves that axis undamped.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/SceneGraphCameras`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Camera modifier that smooths the camera's rotation using a critically damped spring. Each axis is damped independently, so a camera can ease into a new yaw while pitching immediately. A damping factor of zero leaves that axis undamped.
fort_dampen_rotation_camera_modifier<native><public> := class<concrete>(camera_modifier):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `YawDampingFactor` `@editable` | `var YawDampingFactor<native><public>:float = external {}` | Damping factor for the camera yaw. |
| `PitchDampingFactor` `@editable` | `var PitchDampingFactor<native><public>:float = external {}` | Damping factor for the camera pitch. |
| `RollDampingFactor` `@editable` | `var RollDampingFactor<native><public>:float = external {}` | Damping factor for the camera roll. |
