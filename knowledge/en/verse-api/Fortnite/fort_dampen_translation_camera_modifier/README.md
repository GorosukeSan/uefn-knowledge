# fort_dampen_translation_camera_modifier

> Summary: Removed in v44.00 and no longer usable. Up to v43.12 it smoothed the camera's movement with a spring-like lag.
> Applies to: UEFN v43.12 | Module: `/Fortnite.com/SceneGraphCameras`

v44.10 still has no replacement that does the same thing.

## What to do if you used it
Each axis was separate, so a camera could smooth out vertical bumps while tracking sideways at once. From v44.00, code that still refers to this type does not compile because the name is not found, so take those lines out.

If you only want to soften sudden changes, `BoomLengthInterpolationSettings` of [fort_boom_arm_camera_modifier](../fort_boom_arm_camera_modifier/README.md) and `PushInterpolationSettings` of [fort_collision_push_camera_modifier](../fort_collision_push_camera_modifier/README.md) can help. They apply [critically damped](../fort_critical_damper_camera_value_interpolation_settings/README.md) interpolation to the boom length and to being pushed out of walls. They do not smooth the camera's movement itself.

See [Scene Graph cameras](../../../uefn/03_UI_Presentation/SceneGraphCamera.md) for how to put a whole camera together.

## Declaration up to v43.12
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Camera modifier that smooths the camera's movement using a critically damped spring. Each axis is damped independently, so a camera can lag behind vertically while tracking laterally without delay. A damping factor of zero leaves that axis undamped.
fort_dampen_translation_camera_modifier<native><public> := class<concrete>(camera_modifier):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields up to v43.12
| Field | Type | Description |
| --- | --- | --- |
| `ForwardDampingFactor` `@editable` | `float` | Damping factor for camera movement along the Forward axis. |
| `LeftDampingFactor` `@editable` | `float` | Damping factor for camera movement along the Left axis. |
| `UpDampingFactor` `@editable` | `float` | Damping factor for camera movement along the Up axis. |
| `DampenSpace` `@editable` | `fort_camera_offset_space` | The space the damping axes are measured in. |

## Related
- [fort_dampen_rotation_camera_modifier](../fort_dampen_rotation_camera_modifier/README.md)
