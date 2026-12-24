# fort_camera_auto_rotate_direction

> Summary: Which way the camera turns when it turns back automatically.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/SceneGraphCameras`

## When to use it
Set it as `Direction` of [fort_auto_rotate_camera_modifier_settings](../fort_auto_rotate_camera_modifier_settings/README.md). The digest does not describe the individual values.

| Value | Direction the name refers to |
| --- | --- |
| `Facing` | The way the body faces (default) |
| `Movement` | The way it is moving |
| `MovementOrFacing` | The way it is moving, or the way it faces |
| `GlobalForward` | World forward |

## Behavior and notes
- In v44.00, none of the four made the camera turn with a running character ([what was tried](../fort_auto_rotate_camera_modifier_settings/README.md)).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
fort_camera_auto_rotate_direction<native><public> := enum<open>:
    Facing
    Movement
    MovementOrFacing
    GlobalForward
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Related
- [fort_auto_rotate_camera_modifier_settings](../fort_auto_rotate_camera_modifier_settings/README.md)
- [fort_boom_arm_camera_modifier](../fort_boom_arm_camera_modifier/README.md)
