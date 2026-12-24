# air_vent_device

> Summary: Pushes players, vehicles and other objects up into the air. Verse can turn it off and activate it whenever you like.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
It launches whoever stands on it, so it works as a way up to high places or as a geyser. It has no events, so it cannot tell you who was lifted. To score a bounce, use [bouncer_device](../bouncer_device/README.md); that page also compares the movement devices.

## How to use it
By default it is always enabled and launches anyone who steps on it. This example keeps it off and lets it blow for 2 seconds every 8 seconds, like a geyser. A sound plays just before, which gives players time to step on.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

geyser_device := class(creative_device):

    @editable
    Vent:air_vent_device = air_vent_device{}

    @editable
    WarningSound:audio_player_device = audio_player_device{}

    @editable
    IntervalSeconds:float = 8.0

    @editable
    WarningSeconds:float = 1.5

    @editable
    BlowSeconds:float = 2.0

    OnBegin<override>()<suspends>:void =
        loop:
            Vent.Disable()
            Sleep(IntervalSeconds)
            WarningSound.Play()
            Sleep(WarningSeconds)
            Vent.Enable()
            Sleep(BlowSeconds)
```

If you need to know who is on it, overlap a [volume_device](../volume_device/README.md) and check who is inside right before calling `Enable`.

## Declaration
```verse
# Used to boost `agent`s, vehicles, and other objects upwards into the air.
air_vent_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Activates this device.
    Activate<public>():void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `Activate` | Activates the device. |
