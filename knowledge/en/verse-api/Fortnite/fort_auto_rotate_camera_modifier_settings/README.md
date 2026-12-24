# fort_auto_rotate_camera_modifier_settings

> Summary: Settings for turning the camera back automatically while the player is not moving the view.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/SceneGraphCameras`

## When to use it
Set it as `AutoRotateSettings` of a [fort_boom_arm_camera_modifier](../fort_boom_arm_camera_modifier/README.md). According to the digest, after `WaitTime` seconds without input it starts turning toward `Direction`.

When tried in v44.00, however, the camera did not turn even with this enabled. Check that it works in your version before designing the controls around it.

## How to use it
```verse
AutoRotateSettings := fort_auto_rotate_camera_modifier_settings:
    IsEnabled := true
    Direction := fort_camera_auto_rotate_direction.Movement
    WaitTime := 2.0
```

## Behavior and notes
- The v44.00 test used a 0.5-second wait, each of the four `Direction` values and a character running for 4 seconds. The running input came from code.
- By default it is off, `Direction` is `Facing`, `WaitTime` is 1 second and both yaw and pitch are turned (v44.00).
- `DisableThreshold` is in radians. The default is about 0.000175 (0.01 degrees), so the slightest view input stops it (v44.00).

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
| Field | Type | Description |
| --- | --- | --- |
| `IsEnabled` `@editable` | `logic` | Whether to turn back automatically. |
| `Direction` `@editable` | `fort_camera_auto_rotate_direction` | Which way to turn. |
| `WaitTime` `@editable` | `float` | Seconds before it starts turning. |
| `DisableThreshold` `@editable` | `float` | Stops when the player turns the view by this much or more (radians). |
| `ShouldAutoRotateYaw` `@editable` | `logic` | Whether to turn left and right. |
| `ShouldAutoRotatePitch` `@editable` | `logic` | Whether to turn up and down. |
| `InterpolationSettings` `@editable` | `fort_camera_value_interpolation_settings` | Interpolation used while turning. |

## Related
- [fort_boom_arm_camera_modifier](../fort_boom_arm_camera_modifier/README.md)
- [fort_camera_auto_rotate_direction](../fort_camera_auto_rotate_direction/README.md)
- [fort_camera_value_interpolation_settings](../fort_camera_value_interpolation_settings/README.md)
