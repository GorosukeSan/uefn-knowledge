# customizable_light_device

> Summary: Used to create a light which can have its color and brightness manipulated in response to in-game events.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to create a light which can have its color and brightness manipulated in response to in-game events.
customizable_light_device<public> := class<concrete><final>(creative_device_base):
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
