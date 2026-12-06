# gameplay_camera_device

> Summary: Used to update the camera's current viewpoint and rotation based on current camera mode.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to update the camera's current viewpoint and rotation based on current camera mode.
gameplay_camera_device<public> := class<abstract><epic_internal>(creative_device_base):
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

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
