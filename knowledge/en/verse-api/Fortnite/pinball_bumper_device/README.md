# pinball_bumper_device

> Summary: A bumper that knocks back people who hit it. It can also deal damage and award points.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it on a pinball table or as an obstacle in a passage. For a rotating paddle that launches people, use [pinball_flipper_device](../pinball_flipper_device/README.md).

## How to use it
Points (*Score Value*) and damage (*Damage*) are device settings, and both start at none. Separately from those, this example rests the bumper for 10 seconds after 3 hits, so players can slip through to the passage behind it.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

tired_bumper_device := class(creative_device):

    @editable
    Bumper:pinball_bumper_device = pinball_bumper_device{}

    @editable
    HitCount:int = 3

    @editable
    RestSeconds:float = 10.0

    OnBegin<override>()<suspends>:void =
        loop:
            for (Index := 1..HitCount):
                Bumper.ActivatedEvent.Await()
            Bumper.Disable()
            Sleep(RestSeconds)
            Bumper.Enable()
```

`Activate()` sets it off from code without a hit. Unlike the flipper's `Activate`, it does not take the person responsible.

## Declaration
```verse
# A triggered bumper that can knock players back, damage them, and award points.
pinball_bumper_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is activated by an `agent`.
    # Sends the `agent` that activated this device.
    ActivatedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Activates this device.
    Activate<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ActivatedEvent` | `listenable(agent)` | Sends the `agent` who activated it. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `Activate` | Activates the bumper from code. |
