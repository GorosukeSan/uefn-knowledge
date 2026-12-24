# fort_set_rotation_camera_modifier

> Summary: A camera part that replaces the camera's rotation with a set one. The position stays as it is.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/SceneGraphCameras`

## When to use it
Use it when the camera follows a target but must keep one direction, as in top-down and side-scrolling views. To add a small turn instead, use `RotationOffset` of [fort_offset_camera_modifier](../fort_offset_camera_modifier/README.md).

## How to use it
For a camera looking straight down, add "follow, set the rotation, pull back" in that order.

```verse
# Follow is a fort_attach_to_entity_camera_modifier
# The second value is the up/down angle; negative looks down
DownRotation := MakeRotationFromYawPitchRollDegrees(0.0, -90.0, 0.0)
LookDown := fort_set_rotation_camera_modifier{Rotation := DownRotation}
Camera.CameraModifiers.AddModifier(Follow)
Camera.CameraModifiers.AddModifier(LookDown)
# Already facing down, so backward for the camera is up
PullUp := fort_offset_camera_modifier{TranslationOffset := vector3{Forward := -1200.0}}
Camera.CameraModifiers.AddModifier(PullUp)
```

If the rotation goes last, a `CameraSpace` offset has already been computed with the old direction, and the camera does not pull back to where you expect.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that sets the camera's rotation, replacing whatever the camera state arrived with rather than offsetting it. The rotation is always in global-space.
fort_set_rotation_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @editable
    # The global-space rotation to set on the camera.
    var Rotation<native><public>:(/Verse.org/SpatialMath:)rotation = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Rotation` `@editable` | `rotation` | The direction of the view (world rotation). |

## Related
- [camera_modifier](../../Verse/camera_modifier/README.md)
