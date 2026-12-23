# fort_auto_rotate_camera_modifier_settings

> Summary: Auto-rotation settings for a boom arm camera modifier.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/SceneGraphCameras`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Auto-rotation settings for a boom arm camera modifier.
fort_auto_rotate_camera_modifier_settings<native><public> := class<concrete>:
    @editable
    # Whether to enable auto-rotation
    var IsEnabled<native><public>:logic = external {}

    @editable
    # The direction to re-align towards
    Direction<native><public>:fort_camera_auto_rotate_direction = external {}

    @editable
    # The time in seconds, to wait before re-aligning.
    WaitTime<native><public>:float = external {}

    @editable
    # The minimum player-induced/manual rotation in radians, to deactivate auto-rotation.
    DisableThreshold<native><public>:float = external {}

    @editable
    # Whether to auto-rotate yaw.
    ShouldAutoRotateYaw<native><public>:logic = external {}

    @editable
    # Whether to auto-rotate pitch.
    ShouldAutoRotatePitch<native><public>:logic = external {}

    @editable
    # Interpolation settings to use when re-aligning towards the auto-rotate direction.
    InterpolationSettings<native><public>:fort_camera_value_interpolation_settings = external {}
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

## Behavior summary
- Defaults: IsEnabled false, Direction Facing, WaitTime 1.0 second, DisableThreshold 0.000175 rad (about 0.01 degrees), ShouldAutoRotateYaw / Pitch true, InterpolationSettings is the base `fort_camera_value_interpolation_settings` (verified (v44.00, in the editor): the boom arm default and a default created on its own).
- After waiting WaitTime (seconds), returns to the Direction orientation. It stops when the player rotates more than DisableThreshold (rad) (digest).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Each value of the boom arm's default AutoRotateSettings` → `enabled=f dir=Facing wait=1.000000 threshold=0.000175 yaw=t pitch=t interp=base`
- Partially verified (v44.00, in the editor): `Make fort_auto_rotate_camera_modifier_settings with values, set IsEnabled, pass to the boom arm and read` → `set enabledAfterSet=f dir=Movement wait=2.500000 interp=damper(3.000000) viaBoom=Movement standaloneDefault=Facing/1.000000`
- Partially verified (v44.00, in the editor): `Boom arm auto rotation (Facing, wait 0.5 seconds): view direction after turning the character to yaw 90. Compare with no auto rotation` → ` auto0: start=(0,100,-400)y0p0 turned: (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 | auto1: start=(-2583,-79,3282)y0p0 turned: (-2583,-79,3282)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 |`
- Partially verified (v44.00, in the editor): `Add interpolation to the boom arm auto rotation (wait 0.5 seconds) and run east (D) for 4 seconds: 4 directions with critical damper, 2 with pop` → `done`
- Verified (v44.00, in the editor; GetGlobalViewTransform and the screen): enabled and ran east for 4 seconds, but the view yaw stayed 0 (4 Direction types; interpolation default, critical damper and pop). Input was ApplyInput.
