# fort_auto_rotate_camera_modifier_settings

> Summary: Auto-rotation settings for a boom arm camera modifier.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/SceneGraphCameras`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Auto-rotation settings for a boom arm camera modifier.
fort_auto_rotate_camera_modifier_settings<native><public> := class<concrete>:
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `IsEnabled` `@editable` | `var IsEnabled<native><public>:logic = external {}` | Whether to enable auto-rotation |
| `Direction` `@editable` | `Direction<native><public>:fort_camera_auto_rotate_direction = external {}` | The direction to re-align towards |
| `WaitTime` `@editable` | `WaitTime<native><public>:float = external {}` | The time in seconds, to wait before re-aligning. |
| `DisableThreshold` `@editable` | `DisableThreshold<native><public>:float = external {}` | The minimum player-induced/manual rotation in radians, to deactivate auto-rotation. |
| `ShouldAutoRotateYaw` `@editable` | `ShouldAutoRotateYaw<native><public>:logic = external {}` | Whether to auto-rotate yaw. |
| `ShouldAutoRotatePitch` `@editable` | `ShouldAutoRotatePitch<native><public>:logic = external {}` | Whether to auto-rotate pitch. |
| `InterpolationSettings` `@editable` | `InterpolationSettings<native><public>:fort_camera_value_interpolation_settings = external {}` | Interpolation settings to use when re-aligning towards the auto-rotate direction. |
