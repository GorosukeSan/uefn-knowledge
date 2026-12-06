# fort_dampen_translation_camera_modifier

> Summary: Camera modifier that smooths the camera's movement using a critically damped spring. Each axis is damped independently, so a camera can lag behind vertically while tracking laterally without delay. A damping factor of zero leaves that axis undamped.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/SceneGraphCameras`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Camera modifier that smooths the camera's movement using a critically damped spring. Each axis is damped independently, so a camera can lag behind vertically while tracking laterally without delay. A damping factor of zero leaves that axis undamped.
fort_dampen_translation_camera_modifier<native><public> := class<concrete>(camera_modifier):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ForwardDampingFactor` `@editable` | `var ForwardDampingFactor<native><public>:float = external {}` | Damping factor for camera movement along the Forward axis. |
| `LeftDampingFactor` `@editable` | `var LeftDampingFactor<native><public>:float = external {}` | Damping factor for camera movement along the Left axis. |
| `UpDampingFactor` `@editable` | `var UpDampingFactor<native><public>:float = external {}` | Damping factor for camera movement along the Up axis. |
| `DampenSpace` `@editable` | `DampenSpace<native><public>:fort_camera_offset_space = external {}` | The space the damping axes are measured in. |
