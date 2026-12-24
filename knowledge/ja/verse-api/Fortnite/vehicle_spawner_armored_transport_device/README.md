# vehicle_spawner_armored_transport_device

> 要約: 荷台に金庫を積んだ装甲輸送車を出すデバイスです。車としての使い方は[vehicle_spawner_device](../vehicle_spawner_device/README.md)と同じです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使い方
`Vault`が荷台の金庫で、置き型の[bank_vault_device](../bank_vault_device/README.md)と同じ関数とイベントを持ちます。走る車を襲って金庫を破るゲームなら、`Vault.OpenEvent`で「開いた」を受けて報酬を出します。

（型チェック済み・v44.10）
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

    # 最後に弱点を攻撃した人が届く。コードで開けたときは空
    OnVaultOpened(MaybeAgent:?agent):void =
        if (Robber := MaybeAgent?):
            LootGranter.GrantItem(Robber)
```

## 宣言
```verse
# Specialized `vehicle_spawner_device` that allows an armored transport to be configured and spawned.
vehicle_spawner_armored_transport_device<public> := class<concrete><final>(vehicle_spawner_device):
    var<private> Vault<public>:bank_vault_interface = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Vault` | `bank_vault_interface` | 荷台の金庫。読むだけで、別の金庫には差し替えられない。 |
