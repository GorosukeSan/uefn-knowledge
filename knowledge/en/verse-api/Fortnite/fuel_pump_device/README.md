# fuel_pump_device

> Summary: A pump that fuels vehicles. Verse can tell when it runs dry and refill it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when fuel is scarce and teams should fight over the pump. For a place where driving in refuels and repairs the vehicle, use [service_station_device](../service_station_device/README.md).

## How to use it
The fuel at this pump comes back 60 seconds after it runs dry.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

pump_refill_device := class(creative_device):

    @editable
    Pump:fuel_pump_device = fuel_pump_device{}

    @editable
    RefillSeconds:float = 60.0

    OnBegin<override>()<suspends>:void =
        loop:
            Pump.EmptyEvent.Await()
            Sleep(RefillSeconds)
            Pump.Reset()
```

Fuel is infinite by default, so `EmptyEvent` would never arrive. Turn off *Infinite Fuel* and set the amount with *Fuel Capacity*, 1000 by default.

## Behavior and notes
- `Empty(Agent)` grants fuel to the person you pass. Its name reads as if it only empties the pump, so be careful.
- It deals heavy damage to people and things around it when destroyed. By default it cannot be destroyed (*Indestructible*).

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
| Field | Type | Description |
| --- | --- | --- |
| `EmptyEvent` | `listenable(agent)` | Sends the person who emptied the pump. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |
| `Reset` | Refills it to the *Fuel Capacity* amount. |
| `Empty` | Grants fuel to the person. |
