# vehicle_spawner_armored_transport_device

> Summary: Specialized `vehicle_spawner_device` that allows an armored transport to be configured and spawned.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Specialized `vehicle_spawner_device` that allows an armored transport to be configured and spawned.
vehicle_spawner_armored_transport_device<public> := class<concrete><final>(vehicle_spawner_device):
    var<private> Vault<public>:bank_vault_interface = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Vault` | `var<private> Vault<public>:bank_vault_interface = external {}` |  |

## Behavior in the editor
<!-- CHK:BEGIN -->
