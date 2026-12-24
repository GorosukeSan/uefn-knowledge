# gameplay_camera_fixed_point_device

> Summary: A camera device that shows the scene from a fixed place, for security-camera views or one view per room.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it where the composition is decided in advance. To follow the player choose [gameplay_camera_fixed_angle_device](../gameplay_camera_fixed_angle_device/README.md), and to let them look around choose [gameplay_camera_orbit_device](../gameplay_camera_orbit_device/README.md).

## How to use it
[gameplay_camera_device](../gameplay_camera_device/README.md) has the functions and an example that switches by zone. For a view per room, place one device per room.

## Behavior and notes
- The character's body turns to face the same way as the camera. If you want a front view but get the back, also add a `gameplay_controls_third_person_device` to fix the facing direction ([Camera devices](../../../uefn/03_UI_Presentation/CameraDevices.md), section 3).

## Declaration
```verse
# Used to update the camera’s current viewpoint and rotation based on a fixed point.
gameplay_camera_fixed_point_device<public> := class<concrete><final>(gameplay_camera_device):
```

## Related
- [gameplay_camera_device](../gameplay_camera_device/README.md)
