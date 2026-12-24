# vehicle_spawner_armored_transport_device

> Summary: Spawns an armored transport that carries a vault. As a vehicle it works as described for [vehicle_spawner_device](../vehicle_spawner_device/README.md).
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## How to use it
`Vault` is the vault on the truck. It has the same functions and events as the placed [bank_vault_device](../bank_vault_device/README.md). For a game about robbing a moving truck, listen for `Vault.OpenEvent` and hand out the reward there.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

truck_heist_device := class(creative_device):

    @editable
    Truck:vehicle_spawner_armored_transport_device = vehicle_spawner_armored_transport_device{}

    @editable
    LootGranter:item_granter_device = item_granter_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{Truck.Vault.OpenEvent.Subscribe(OnVaultOpened)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    # The last agent to damage a weakpoint, or empty when opened by code
    OnVaultOpened(MaybeAgent:?agent):void =
        if (Robber := MaybeAgent?):
            LootGranter.GrantItem(Robber)
```

## Declaration
```verse
# Specialized `vehicle_spawner_device` that allows an armored transport to be configured and spawned.
vehicle_spawner_armored_transport_device<public> := class<concrete><final>(vehicle_spawner_device):
    var<private> Vault<public>:bank_vault_interface = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Vault` | `bank_vault_interface` | The vault on the truck. Read-only. |
