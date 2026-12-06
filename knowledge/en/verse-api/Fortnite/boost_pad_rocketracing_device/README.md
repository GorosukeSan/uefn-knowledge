# boost_pad_rocketracing_device

> Summary: A boost pad that applies speed to Rocket Racing Vehicles driving over it.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# A boost pad that applies speed to Rocket Racing Vehicles driving over it.
boost_pad_rocketracing_device<public> := class<concrete><final>(creative_device_base, enableable):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `TriggerEvent` | `TriggerEvent<public>:listenable(?agent) = external {}` | Signals when a Rocket Racing Vehicle triggers this device, returning the `agent` driving the instigating vehicle, if applicable. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enable this device. While enabled, this applies speed to Rocket Racing Vehicles driving over it. |
| [Disable](Disable.md) | Disable this device. While disabled, this will not affect Rocket Racing Vehicles driving over it. |
| [IsEnabled](IsEnabled.md) | Succeeds if the device is enabled, fails if it's disabled. |
