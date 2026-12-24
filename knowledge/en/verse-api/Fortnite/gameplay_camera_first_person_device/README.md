# gameplay_camera_first_person_device

> Summary: A camera device that gives the player a first-person view.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to narrow what players see, as in a horror house or a sniping spot. To make the whole island first person, add it at the start and for each player who joins later.

## How to use it
`AddTo` switches to first person and `RemoveFrom` switches back. See [gameplay_camera_device](../gameplay_camera_device/README.md) for the functions.

## Behavior and notes
- A respawn can take the camera off. If a variable remembers "now in first person", add the camera again on respawn or reset the variable ([Camera devices](../../../uefn/03_UI_Presentation/CameraDevices.md), section 9).

## Declaration
```verse
# Used to update the camera's viewpoint from the perspective of the player character.
gameplay_camera_first_person_device<public> := class<concrete><final>(gameplay_camera_device):
```

## Related
- [gameplay_camera_device](../gameplay_camera_device/README.md)
