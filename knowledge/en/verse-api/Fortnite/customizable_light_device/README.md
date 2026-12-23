# customizable_light_device

> Summary: Used to create a light which can have its color and brightness manipulated in response to in-game events.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to create a light which can have its color and brightness manipulated in response to in-game events.
customizable_light_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets the light to its initial state.
    (/Fortnite.com/Devices/customizable_light_device:)Reset<public>():void = external {}

    # Turns on the light.
    TurnOn<public>():void = external {}

    # Turns off the light.
    TurnOff<public>():void = external {}

    # Toggles between `TurnOn` and `TurnOff`.
    Toggle<public>():void = external {}

    # Dims the light by *Dimming Amount*.
    DimLight<public>():void = external {}

    # Brightens the light by *Dimming Amount*.
    UndimLight<public>():void = external {}
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Reset](Reset.md) | Resets the light to its initial state. |
| [TurnOn](TurnOn.md) | Turns on the light. |
| [TurnOff](TurnOff.md) | Turns off the light. |
| [Toggle](Toggle.md) | Toggles between `TurnOn` and `TurnOff`. |
| [DimLight](DimLight.md) | Dims the light by *Dimming Amount*. |
| [UndimLight](UndimLight.md) | Brightens the light by *Dimming Amount*. |

## Behavior in the editor
<!-- CHK:BEGIN -->
