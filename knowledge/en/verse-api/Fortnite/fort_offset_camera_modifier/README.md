# fort_offset_camera_modifier

> Summary: A camera part that shifts the camera's position and rotation by a set amount.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/SceneGraphCameras`

## When to use it
Use it for adjustments such as moving sideways for an over-the-shoulder view or raising the camera to look down. To set the place itself rather than an amount, use [fort_set_translation_camera_modifier](../fort_set_translation_camera_modifier/README.md).

## How to use it
`OffsetSpace` chooses the directions the offset follows. Use `CameraSpace` for "sideways as seen on screen", such as over the right shoulder, and `GlobalSpace` for world directions, such as always straight up.

```verse
# Over the right shoulder. Negative Left is right
fort_offset_camera_modifier:
    TranslationOffset := vector3{Left := -60.0, Up := 20.0}
    OffsetSpace := fort_camera_offset_space.CameraSpace
```

The default is `CameraSpace` (v44.00).

## Behavior and notes
- The order matters. With 100 cm forward in `CameraSpace`, adding it first moves along the original direction, while adding it after [fort_set_rotation_camera_modifier](../fort_set_rotation_camera_modifier/README.md) moves along the new one.
- You can add and remove it while the camera is shown. In v44.00 the view changed about 0.5 to 1 second later, so allow for that when timing matters.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that offsets the camera in the specified space.
fort_offset_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @editable
    # The translation offset to apply to the camera.
    var TranslationOffset<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    @editable
    # The rotation offset to apply to the camera.
    var RotationOffset<native><public>:(/Verse.org/SpatialMath:)rotation = external {}

    @editable
    # The space in which to apply the offset.
    OffsetSpace<native><public>:fort_camera_offset_space = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `TranslationOffset` `@editable` | `vector3` | How far to shift the position (cm). |
| `RotationOffset` `@editable` | `rotation` | How far to turn. |
| `OffsetSpace` `@editable` | `fort_camera_offset_space` | Which directions the offset follows. |

## Related
- [camera_modifier](../../Verse/camera_modifier/README.md)
- [fort_camera_offset_space](../fort_camera_offset_space/README.md)
