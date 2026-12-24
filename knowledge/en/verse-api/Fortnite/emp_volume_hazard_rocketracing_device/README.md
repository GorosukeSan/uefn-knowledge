# emp_volume_hazard_rocketracing_device

> Summary: A volume that slows Rocket Racing vehicles.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Place it where drivers should steer around on a Rocket Racing course. It is the counterpart of [boost_pad_rocketracing_device](../boost_pad_rocketracing_device/README.md), with the same function and event names. That page has a gate that alternates the two.

## How to use it
Here the hazard rests for 5 seconds after catching the leader, which lets the followers through and creates a chance to overtake.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

leader_penalty_device := class(creative_device):

    @editable
    EmpHazard:emp_volume_hazard_rocketracing_device = emp_volume_hazard_rocketracing_device{}

    @editable
    RestSeconds:float = 5.0

    OnBegin<override>()<suspends>:void =
        loop:
            EmpHazard.TriggerEvent.Await()
            EmpHazard.Disable()
            Sleep(RestSeconds)
            EmpHazard.Enable()
```

The strength and duration of the slowdown are fixed. The device settings let you choose the shape of the volume, and Verse can only enable or disable it.

The `?agent` in `TriggerEvent` is the driver of the vehicle that was caught. Unwrap it with `?` before sending that person a message.

## Declaration
```verse
# A configurable EMP Volume Hazard that slows Rocket Racing Vehicles.
emp_volume_hazard_rocketracing_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enable this device. While enabled, this slows Rocket Racing Vehicles.
    Enable<override>():void = external {}

    # Disable this device. While disabled, this has no effect on Rocket Racing Vehicles.
    Disable<override>():void = external {}

    # Succeeds if the device is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Signals when a Rocket Racing Vehicle triggers this device, returning the `agent` driving the instigating vehicle, if applicable.
    TriggerEvent<public>:listenable(?agent) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `TriggerEvent` | `listenable(?agent)` | Arrives when a Rocket Racing vehicle is caught. Sends the driver, if any. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the hazard. |
| `Disable` | Disables the hazard, so vehicles are not affected. |
| `IsEnabled` | Succeeds if the hazard is enabled. |
