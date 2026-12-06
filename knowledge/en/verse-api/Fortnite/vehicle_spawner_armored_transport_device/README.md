# vehicle_spawner_armored_transport_device

> Summary: Specialized `vehicle_spawner_device` that allows an armored transport to be configured and spawned.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Specialized `vehicle_spawner_device` that allows an armored transport to be configured and spawned.
vehicle_spawner_armored_transport_device<public> := class<concrete><final>(vehicle_spawner_device):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Vault` | `var<private> Vault<public>:bank_vault_interface = external {}` |  |
