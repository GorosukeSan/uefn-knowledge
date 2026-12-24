# fort_field_of_view_camera_modifier

> Summary: A camera part that changes the field of view. It is `@experimental`, so it cannot be used on a published island.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/SceneGraphCameras`

## When to use it
To change the field of view, set `FieldOfView` on the camera itself ([perspective_camera_component](../../Verse/perspective_camera_component/README.md)). That also works on a published island.

This part is useful in `PostCameraModifiers`, to change the angle in the same way whichever camera is shown. For now, keep it to private testing.

## Behavior and notes
- The unit is radians, for the horizontal angle on a 16:9 screen. The initial value was about 1.57, or 90 degrees (v44.00).
- According to the digest, the value is clamped to 1 to 179 degrees, and orthographic cameras are left unchanged.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# Camera modifier that sets the camera's horizontal field of view, by changing the lens focal length to match the camera's sensor. Orthographic cameras are left unchanged.
fort_field_of_view_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @experimental
    @editable
    # Horizontal field of view in radians, specified for an aspect ratio of 16:9, the same as perspective_camera_component's FieldOfView. Clamped between 1 and 179 degrees.
    var FieldOfView<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `FieldOfView` `@editable` | `float` | Horizontal field of view (radians, on a 16:9 screen). |

## Related
- [camera_modifier](../../Verse/camera_modifier/README.md)
- [Choosing cameras for publishing](../../../uefn/04_Gameplay_Platform/CameraDevicesForPublishing.md)
