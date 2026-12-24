# gameplay_camera_fixed_angle_device

> Summary: A camera device that follows the player at a fixed angle, for top-down or side-scrolling views.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when players move through a large area and the view should not turn. To fix the camera's place as well, use [gameplay_camera_fixed_point_device](../gameplay_camera_fixed_point_device/README.md).

## How to use it
Use the functions of [gameplay_camera_device](../gameplay_camera_device/README.md). For a side scroller, combine it with a device that limits movement direction. The device also has a projection mode setting for a view without perspective ([Camera devices](../../../uefn/03_UI_Presentation/CameraDevices.md), section 12).

## Declaration
```verse
# Used to update the camera’s current viewpoint and rotation based on a fixed angle.
gameplay_camera_fixed_angle_device<public> := class<concrete><final>(gameplay_camera_device):
```

## Related
- [gameplay_camera_device](../gameplay_camera_device/README.md)
