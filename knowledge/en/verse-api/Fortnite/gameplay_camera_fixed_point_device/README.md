# gameplay_camera_fixed_point_device

> Summary: Used to update the camera’s current viewpoint and rotation based on a fixed point.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to update the camera’s current viewpoint and rotation based on a fixed point.
gameplay_camera_fixed_point_device<public> := class<concrete><final>(gameplay_camera_device):
```

## Behavior summary
- The view was checked with `fort_character.GetGlobalViewTransform()` (the number of camera_component among the player's descendants stays 1 whichever device is added; a device camera does not appear as a Scene Graph camera_component).
- A separate mechanism from the Scene Graph camera (`camera_director_component.AddCamera`). The number of camera_component among the player's descendants stays 1.
