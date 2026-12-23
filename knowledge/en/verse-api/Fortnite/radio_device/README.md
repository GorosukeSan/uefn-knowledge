# radio_device

> Summary: Used to play curated music from the device or one or more registered `agent`s.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to play curated music from the device or one or more registered `agent`s.
radio_device<public> := class<concrete><final>(creative_device_base):
    # Starts playing audio from this device.
    Play<public>():void = external {}

    # Stops playing audio from this device.
    Stop<public>():void = external {}

    # Adds the specified agent as a target for the Radio to play audio from
    Register<public>(Agent:agent):void = external {}

    # Removes the specified agent as a target for the Radio to play audio from if previously Registered
    Unregister<public>(Agent:agent):void = external {}

    # Removes all previously registered agents as targets for the Radio to play audio from
    UnregisterAll<public>():void = external {}

    # Shows this device in the world.
    Show<public>()<transacts>:void = external {}

    # Hides this device from the world.
    Hide<public>()<transacts>:void = external {}
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Play](Play.md) | Starts playing audio from this device. |
| [Stop](Stop.md) | Stops playing audio from this device. |
| [Register](Register.md) | Adds the specified agent as a target for the Radio to play audio from |
| [Unregister](Unregister.md) | Removes the specified agent as a target for the Radio to play audio from if previously Registered |
| [UnregisterAll](UnregisterAll.md) | Removes all previously registered agents as targets for the Radio to play audio from |
| [Show](Show.md) | Shows this device in the world. |
| [Hide](Hide.md) | Hides this device from the world. |

## Behavior in the editor
<!-- CHK:BEGIN -->
