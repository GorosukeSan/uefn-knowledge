# gameplay_camera_orbit_device

> Summary: A camera device that follows its target and lets the player rotate around it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to keep controls close to the standard third person while changing the distance or height, for example for a wide view, a vehicle or a boss fight.

## How to use it
Use the functions of [gameplay_camera_device](../gameplay_camera_device/README.md). To switch between close and wide, place two devices with different distances and swap them. Verse cannot change the field of view or distance (as of v44.00).

## Behavior and notes
- It normally circles the player. To follow a prop, override the focus target in the editor settings. Each device has one target, so place one per player if each follows something different.
- A Scene Graph `entity` cannot be chosen as the target (v43.10).
- Sections 4, 6 and 7 of [Camera devices](../../../uefn/03_UI_Presentation/CameraDevices.md) cover the detailed settings and what to do when the direction is not what you expect.

## Declaration
```verse
# Used to update the camera's viewpoint to follow the target and be rotated manually.
gameplay_camera_orbit_device<public> := class<concrete><final>(gameplay_camera_device):
```

## Related
- [gameplay_camera_device](../gameplay_camera_device/README.md)
