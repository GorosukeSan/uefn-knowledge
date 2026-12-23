# gameplay_camera_device

> Summary: Used to update the camera's current viewpoint and rotation based on current camera mode.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to update the camera's current viewpoint and rotation based on current camera mode.
gameplay_camera_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Adds the camera to the `Agent`'s camera stack and pushes it to be the active camera.
    AddTo<public>(Agent:agent):void = external {}

    # Adds the camera to all `Agent`s camera stacks and pushes it to be the active camera.
    AddToAll<public>():void = external {}

    # Removes the camera from the `Agent`'s camera stack and pops from being the active camera replacing it with the next one in the stack.
    RemoveFrom<public>(Agent:agent):void = external {}

    # Removes the camera from all `Agent`s camera stacks and pops from being the active camera replacing it with the next one in the stack.
    RemoveFromAll<public>():void = external {}
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [AddTo](AddTo.md) | Adds the camera to the `Agent`'s camera stack and pushes it to be the active camera. |
| [AddToAll](AddToAll.md) | Adds the camera to all `Agent`s camera stacks and pushes it to be the active camera. |
| [RemoveFrom](RemoveFrom.md) | Removes the camera from the `Agent`'s camera stack and pops from being the active camera replacing it with the next one |
| [RemoveFromAll](RemoveFromAll.md) | Removes the camera from all `Agent`s camera stacks and pops from being the active camera replacing it with the next one |

## Behavior summary
- Cameras are stacked in a per-player "stack" and the top one is used. Removing it returns to the next one (digest; checked in the editor).
- The view was checked with `fort_character.GetGlobalViewTransform()` (the number of camera_component among the player's descendants stays 1 whichever device is added; a device camera does not appear as a Scene Graph camera_component).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Verse types (casts) of the 4 devices of /CRD_CameraModes` → `first=first_person fixedPoint=fixed_point orbit=orbit persp=fixed_angle`

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
