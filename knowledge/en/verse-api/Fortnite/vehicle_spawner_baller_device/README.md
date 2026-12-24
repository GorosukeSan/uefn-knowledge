# vehicle_spawner_baller_device

> Summary: Spawns a Baller. Respawning and the enter/exit events work as described for [vehicle_spawner_device](../vehicle_spawner_device/README.md); this type adds energy refills.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## How to use it
A Baller runs on energy and sends `OutOfEnergyEvent` when it runs out. `RefillEnergy` refills it, so rules such as "recover at the station" or "out when it is empty" go here.

By default, though, the energy never goes down. Set *Has Infinite Energy* to *No* in the Details panel. While it is *Yes*, `OutOfEnergyEvent` does not arrive.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

baller_station_device := class(creative_device):

    @editable
    Baller:vehicle_spawner_baller_device = vehicle_spawner_baller_device{}

    # A trigger placed at the station
    @editable
    StationTrigger:trigger_device = trigger_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            StationTrigger.TriggeredEvent.Subscribe(OnStationReached)
            Baller.OutOfEnergyEvent.Subscribe(OnOutOfEnergy)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnStationReached(MaybeAgent:?agent):void =
        Baller.RefillEnergy()

    # Ran out before the station: start over with a new one
    OnOutOfEnergy():void =
        Baller.RespawnVehicle()
```

This example handles one Baller. It is refilled no matter who steps on the trigger.

## Declaration
```verse
# Specialized `vehicle_spawner_device` that allows a Baller vehicle to be configured and spawned.
vehicle_spawner_baller_device<public> := class<concrete><final>(vehicle_spawner_device):
    # Signaled when the vehicle runs out of energy.
    OutOfEnergyEvent<public>:listenable(tuple()) = external {}

    # Refills the vehicle's energy.
    RefillEnergy<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `OutOfEnergyEvent` | `listenable(tuple())` | Signaled when the vehicle runs out of energy. |

## Functions
| Function | Description |
| --- | --- |
| `RefillEnergy` | Refills the vehicle's energy. |
