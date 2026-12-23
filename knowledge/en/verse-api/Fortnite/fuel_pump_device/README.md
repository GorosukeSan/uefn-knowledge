# fuel_pump_device

> Summary: Used to provide fuel sources for vehicles. Can also be used to deal considerable damage to `agent`s and the environment when destroyed.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to provide fuel sources for vehicles. Can also be used to deal considerable damage to `agent`s and the environment when destroyed.
fuel_pump_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the fuel pump is emptied.
    # Sends the `agent` that emptied the fuel pump.
    EmptyEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets fuel stock to *Fuel Capacity* value.
    (/Fortnite.com/Devices/fuel_pump_device:)Reset<public>():void = external {}

    # Grants fuel to `Agent`.
    Empty<public>(Agent:agent):void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `EmptyEvent` | `EmptyEvent<public>:listenable(agent) = external {}` | Signaled when the fuel pump is emptied. Sends the `agent` that emptied the fuel pump. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Reset](Reset.md) | Resets fuel stock to *Fuel Capacity* value. |
| [Empty](Empty.md) | Grants fuel to `Agent`. |

## Behavior in the editor
<!-- CHK:BEGIN -->
