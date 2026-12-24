# water_device

> Summary: Creates a body of water to swim, fish or drive boats in. The water level can also go up and down.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for a room that slowly floods, or a path that appears when the water is drained. It also tells you when players enter or leave the water, so "fall in and you fail" works too.

## How to use it
Pulling the lever floods this room, and the water drains ten seconds after it is full.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

flood_room_device := class(creative_device):

    @editable
    Lever:button_device = button_device{}

    # Set the starting water level to 0 for a dry room
    @editable
    Water:water_device = water_device{}

    @editable
    HoldSeconds:float = 10.0

    OnBegin<override>()<suspends>:void =
        loop:
            Lever.InteractedWithEvent.Await()
            Water.BeginVerticalFilling()
            Water.VerticalFillingCompletedEvent.Await()
            Sleep(HoldSeconds)
            Water.BeginVerticalEmptying()
            Water.VerticalEmptyingCompletedEvent.Await()
```

The room should be dry at the start, so set *Default Vertical Water Percentage* in the Details panel to 0. The default is 100, which starts with the water full.

This option only decides the starting level. `BeginVerticalFilling` fills the volume to the very top whatever the percentage is, and `VerticalFillingCompletedEvent` arrives when it is full. To stop at a height in between, use `StopVerticalMovement`.

`ResumeVerticalMovement` continues from where the water stopped. `Reset` returns it to the starting level set in the Details panel.

### Knowing who is in the water
`AgentEntersWaterEvent` and `AgentExitsWaterEvent` arrive as players go in and out. No function lists who is in the water (v44.10), so keep your own count if you need one.

## Behavior and notes
- Calling `BeginVerticalFilling` while the device was disabled did not send the completed event (v44.00). Call `Enable` first, or code that awaits it will never continue.
- Calling `BeginVerticalFilling` when the volume is already full does not send `VerticalFillingCompletedEvent`, and `Reset` sends no completed event either (both v44.10). Code that awaits the event in these cases never continues.
- How long the water takes depends on the height of the volume and on the filling and emptying speeds in the Details panel. The default speed is 60 tiles per minute, and a volume four tiles high filled from empty in about four seconds (v44.10). Wait for the completed events instead of a number of seconds, so that the code still works when you change the size.

## Declaration
```verse
# Used to create and manipulate volumes of water where players can swim, fish, or drive boats.
water_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` enters the water.
    # Sends `agent` that entered the water.
    AgentEntersWaterEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits the water.
    # Sends `agent` that exited the water.
    AgentExitsWaterEvent<public>:listenable(agent) = external {}

    # Signals when the volume is filled to the water level set in the *Default Vertical Water Percentage* option.
    VerticalFillingCompletedEvent<public>:listenable(tuple()) = external {}

    # Signals when the water volume is completely empty.
    VerticalEmptyingCompletedEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets the water level in the volume to the value set in the *Default Vertical Water Percentage* option.
    (/Fortnite.com/Devices/water_device:)Reset<public>():void = external {}

    # Starts vertically emptying the water in the volume.
    BeginVerticalEmptying<public>():void = external {}

    # Starts vertically filling the water in the volume.
    BeginVerticalFilling<public>():void = external {}

    # Stops filling or emptying the volume.
    StopVerticalMovement<public>():void = external {}

    # Resumes either filling or emptying the volume.
    ResumeVerticalMovement<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AgentEntersWaterEvent` | `listenable(agent)` | Signaled when an `agent` enters the water. |
| `AgentExitsWaterEvent` | `listenable(agent)` | Signaled when an `agent` exits the water. |
| `VerticalFillingCompletedEvent` | `listenable(tuple())` | Signaled when the volume is filled to the top. |
| `VerticalEmptyingCompletedEvent` | `listenable(tuple())` | Signaled when the volume is completely empty. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `Reset` | Resets the water level to the value of *Default Vertical Water Percentage*. |
| `BeginVerticalEmptying` | Starts lowering the water. |
| `BeginVerticalFilling` | Starts raising the water, up to the top. |
| `StopVerticalMovement` | Stops filling or emptying. |
| `ResumeVerticalMovement` | Resumes filling or emptying. |
