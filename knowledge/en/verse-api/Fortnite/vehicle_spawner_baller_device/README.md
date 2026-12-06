# vehicle_spawner_baller_device

> Summary: Specialized `vehicle_spawner_device` that allows a Baller vehicle to be configured and spawned.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Specialized `vehicle_spawner_device` that allows a Baller vehicle to be configured and spawned.
vehicle_spawner_baller_device<public> := class<concrete><final>(vehicle_spawner_device):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `OutOfEnergyEvent` | `OutOfEnergyEvent<public>:listenable(tuple()) = external {}` | Signaled when the vehicle runs out of energy. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [RefillEnergy](RefillEnergy.md) | Refills the vehicle's energy. |
