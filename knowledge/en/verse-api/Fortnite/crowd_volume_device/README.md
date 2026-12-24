# crowd_volume_device

> Summary: Fills an area with a cheering crowd.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for stadium seats or a goal celebration. Density and alignment are set on the device, and Verse can only enable and disable it.

## How to use it
The default area is one tile in width, depth and height, so enlarge it to fit the seats. In this example, a goal brings in the crowd for 10 seconds.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

goal_crowd_device := class(creative_device):

    @editable
    GoalTrigger:trigger_device = trigger_device{}

    @editable
    Crowd:crowd_volume_device = crowd_volume_device{}

    @editable
    CheerSeconds:float = 10.0

    OnBegin<override>()<suspends>:void =
        # As placed, the crowd is there from the start
        Crowd.Disable()
        loop:
            GoalTrigger.TriggeredEvent.Await()
            Crowd.Enable()
            Sleep(CheerSeconds)
            Crowd.Disable()
```

It calls `Disable` first because the device is enabled by default. Another goal during the cheer does not extend the time.

## Declaration
```verse
# Spawns a crowd to cheer you on.
crowd_volume_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the crowd. |
| `Disable` | Disables the crowd. |
