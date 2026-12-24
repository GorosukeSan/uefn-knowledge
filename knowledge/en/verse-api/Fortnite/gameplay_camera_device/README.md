# gameplay_camera_device

> Summary: The type shared by the camera devices that change a player's view. `AddTo` puts the camera on a player and `RemoveFrom` returns the previous view.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use a camera device to switch to a fixed view in a hallway, or to first person while aiming, with the camera itself set up in the editor. You place one of four kinds.

| View | Device |
| --- | --- |
| From a fixed place | [gameplay_camera_fixed_point_device](../gameplay_camera_fixed_point_device/README.md) |
| Follows at a fixed angle | [gameplay_camera_fixed_angle_device](../gameplay_camera_fixed_angle_device/README.md) |
| Can be rotated around the target | [gameplay_camera_orbit_device](../gameplay_camera_orbit_device/README.md) |
| First person | [gameplay_camera_first_person_device](../gameplay_camera_first_person_device/README.md) |

To change the field of view or distance during play, use the [Scene Graph cameras](../../../uefn/03_UI_Presentation/SceneGraphCamera.md), which Verse can adjust.

## How to use it
This shows a hallway from a fixed point while a player is inside a zone. All four kinds have the same functions, so changing the type gives you another view.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hallway_view_device := class(creative_device):

    @editable
    Zone:mutator_zone_device = mutator_zone_device{}

    @editable
    Camera:gameplay_camera_fixed_point_device = gameplay_camera_fixed_point_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            Zone.AgentEntersEvent.Subscribe(OnEntered)
            Zone.AgentExitsEvent.Subscribe(OnExited)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        Camera.RemoveFromAll()

    OnEntered(Agent:agent):void =
        Camera.AddTo(Agent)

    OnExited(Agent:agent):void =
        Camera.RemoveFrom(Agent)
```

Declare the `@editable` as one of the four kinds, not as `gameplay_camera_device`. To handle different kinds in one piece of code, put them in a `[]gameplay_camera_device` array.

### Stacking cameras
Cameras stack up per player and the top one is shown. Removing it returns to the one below. In v44.00, with an orbit camera on top of a fixed point, removing the orbit returned to the fixed point, and removing both returned to the normal view. You can keep a base camera on and put another over it for a cutscene.

### Together with a teleport
Remove the old camera with `RemoveFrom`, move the player, then `AddTo` the new camera. If the camera goes on first, the player sees it chase after them from the old position.

## Behavior and notes
- Calling `AddTo` on a device that is disabled does not change the view (v44.00).
- Calling `RemoveFrom` for a player who does not have the camera does nothing (v44.00), so cleanup code can call it without checking.
- The camera of this device cannot be found as a Scene Graph `camera_component` (v44.00), so Verse cannot read or change its field of view.
- To cover players who join later, call `AddTo` for them from `PlayerAddedEvent()`.
- When two features share one device, `RemoveFrom` from one also removes it for the other. Put something in between that counts the users ([Camera devices](../../../uefn/03_UI_Presentation/CameraDevices.md), section 9).
- Scene Graph cameras took priority when both were used (v43.10). If a camera device does not show, check for a Scene Graph camera that is still active.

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
| Function | Description |
| --- | --- |
| `AddTo` | Puts the camera on one player and switches to it. |
| `AddToAll` | Puts the camera on everyone. |
| `RemoveFrom` | Takes the camera off one player and returns to the view below it. |
| `RemoveFromAll` | Takes the camera off everyone. |
| `Enable` | Makes the device usable. |
| `Disable` | Makes the device unusable. `AddTo` stops working. |

## Related
- [Camera devices](../../../uefn/03_UI_Presentation/CameraDevices.md)
- [Choosing cameras for publishing](../../../uefn/04_Gameplay_Platform/CameraDevicesForPublishing.md)
- [learn: switching cameras by area](https://learn.gorosuke.net/en/device/show/camera/)
