# gameplay_camera_first_person_device

> Summary: Used to update the camera's viewpoint from the perspective of the player character.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to update the camera's viewpoint from the perspective of the player character.
gameplay_camera_first_person_device<public> := class<concrete><final>(gameplay_camera_device):
```

## Behavior summary
- `class<concrete><final>(gameplay_camera_device)`. Sets the view to the player character's eyes (first person) (digest).
- The view was checked with `fort_character.GetGlobalViewTransform()` (the number of camera_component among the player's descendants stays 1 whichever device is added; a device camera does not appear as a Scene Graph camera_component).
- A separate mechanism from the Scene Graph camera (`camera_director_component.AddCamera`). The number of camera_component among the player's descendants stays 1.
