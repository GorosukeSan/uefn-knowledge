# crash_pad_device

> Summary: A crash pad that launches players high into the air and protects them from fall damage.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it as a platform in an obstacle course or a safe landing spot below a high place. To control the direction and strength in detail, use [movement_modulator_device](../movement_modulator_device/README.md). To keep carrying players on wind, use [skydive_volume_device](../skydive_volume_device/README.md).

## How to use it
This pad stops working for five seconds after three launches.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

tired_pad_device := class(creative_device):

    @editable
    CrashPad:crash_pad_device = crash_pad_device{}

    @editable
    LaunchLimit:int = 3

    @editable
    RestSeconds:float = 5.0

    OnBegin<override>()<suspends>:void =
        loop:
            for (Count := 1..LaunchLimit):
                CrashPad.LaunchedEvent.Await()
            CrashPad.Disable()
            Sleep(RestSeconds)
            CrashPad.Enable()
```

`LaunchedEvent` arrives on every launch with the player who was launched. It is all you need for things like "a prize after ten jumps" or "the last one to jump wins".

While disabled, the pad does not launch anyone. Alternating two pads makes players think about when to cross. The exercise linked below has you switch one with buttons.

## Declaration
```verse
# Used to place a crash pad that can bounce players and protect them from fall damage.
crash_pad_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` is launched by this device.
    # Sends the launched `agent`.
    LaunchedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `LaunchedEvent` | `listenable(agent)` | Signaled when an `agent` is launched by this device. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |

## Related
- [Exercise: switching a crash pad (learn.gorosuke.net)](https://learn.gorosuke.net/en/gorosuke-juku/start/crash-pad-switch/)
