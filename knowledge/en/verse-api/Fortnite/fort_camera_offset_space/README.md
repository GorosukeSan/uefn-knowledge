# fort_camera_offset_space

> Summary: Which directions a camera offset follows.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/SceneGraphCameras`

## When to use it
Set it as `OffsetSpace` of [fort_offset_camera_modifier](../fort_offset_camera_modifier/README.md).

| Value | Follows | Use it to |
| --- | --- | --- |
| `CameraSpace` | The camera's direction (default) | Move sideways as seen on screen, as in an over-the-shoulder view |
| `PivotSpace` | The direction of the camera's pivot | Move relative to the point the camera turns around |
| `GlobalSpace` | World directions | Raise the camera straight up whichever way it faces |

## How to use it
```verse
# Raise the camera 1 m whichever way it faces
fort_offset_camera_modifier:
    TranslationOffset := vector3{Up := 100.0}
    OffsetSpace := fort_camera_offset_space.GlobalSpace
```

## Behavior and notes
- Offsetting a left-facing camera forward by 100 cm moved it left with `CameraSpace` and toward world forward with `GlobalSpace` (v44.00).
- On a camera with no other modifiers, `PivotSpace` gave the same result as `CameraSpace` (v44.00).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
fort_camera_offset_space<native><public> := enum<open>:
    CameraSpace
    PivotSpace
    GlobalSpace
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Related
- [fort_offset_camera_modifier](../fort_offset_camera_modifier/README.md)
