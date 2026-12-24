# boost_pad_rocketracing_device

> Summary: A pad that speeds up Rocket Racing vehicles driving over it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Place it along the racing line of a Rocket Racing course. It only affects Rocket Racing vehicles, so to speed up players on foot or other vehicles, use [nitro_hoop_device](../nitro_hoop_device/README.md). Its opposite, which slows them down, is [emp_volume_hazard_rocketracing_device](../emp_volume_hazard_rocketracing_device/README.md).

## How to use it
This gate swaps a boost pad and an EMP volume in the same spot every 5 seconds, so drivers have to time their approach.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

boost_or_emp_gate_device := class(creative_device):

    @editable
    BoostPad:boost_pad_rocketracing_device = boost_pad_rocketracing_device{}

    @editable
    EmpHazard:emp_volume_hazard_rocketracing_device = emp_volume_hazard_rocketracing_device{}

    @editable
    SwapSeconds:float = 5.0

    OnBegin<override>()<suspends>:void =
        loop:
            EmpHazard.Disable()
            BoostPad.Enable()
            Sleep(SwapSeconds)
            BoostPad.Disable()
            EmpHazard.Enable()
            Sleep(SwapSeconds)
```

Both are switched with just `Enable` and `Disable`, and a disabled one does nothing to vehicles. Stopping one before starting the other avoids a moment where both apply.

To count boosts, use `TriggerEvent`. It sends `?agent`, which is empty when nobody is driving.

## Declaration
```verse
# A boost pad that applies speed to Rocket Racing Vehicles driving over it.
boost_pad_rocketracing_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enable this device. While enabled, this applies speed to Rocket Racing Vehicles driving over it.
    Enable<override>():void = external {}

    # Disable this device. While disabled, this will not affect Rocket Racing Vehicles driving over it.
    Disable<override>():void = external {}

    # Succeeds if the device is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Signals when a Rocket Racing Vehicle triggers this device, returning the `agent` driving the instigating vehicle, if applicable.
    TriggerEvent<public>:listenable(?agent) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `TriggerEvent` | `listenable(?agent)` | Arrives when a Rocket Racing vehicle drives over it. Sends the driver, if any. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the pad. |
| `Disable` | Disables the pad, so vehicles are not affected. |
| `IsEnabled` | Succeeds if the pad is enabled. |
