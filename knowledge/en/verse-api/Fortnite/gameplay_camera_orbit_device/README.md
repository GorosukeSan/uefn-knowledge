# gameplay_camera_orbit_device

> Summary: Used to update the camera's viewpoint to follow the target and be rotated manually.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to update the camera's viewpoint to follow the target and be rotated manually.
gameplay_camera_orbit_device<public> := class<concrete><final>(gameplay_camera_device):
```

## Behavior summary
- Stacked on a fixed point, the view ended up near the root (−48, 72, −96) (it follows the player).
- The view was checked with `fort_character.GetGlobalViewTransform()` (the number of camera_component among the player's descendants stays 1 whichever device is added; a device camera does not appear as a Scene Graph camera_component).
- A separate mechanism from the Scene Graph camera (`camera_director_component.AddCamera`). The number of camera_component among the player's descendants stays 1.
