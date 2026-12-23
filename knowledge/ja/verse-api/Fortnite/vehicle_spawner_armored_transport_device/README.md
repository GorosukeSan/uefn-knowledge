# vehicle_spawner_armored_transport_device

> 要約: `vehicle_spawner_device` を継承し、装甲輸送車を設定してスポーンさせるデバイス。フィールド `Vault` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Specialized `vehicle_spawner_device` that allows an armored transport to be configured and spawned.
vehicle_spawner_armored_transport_device<public> := class<concrete><final>(vehicle_spawner_device):
    var<private> Vault<public>:bank_vault_interface = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Vault` | `var<private> Vault<public>:bank_vault_interface = external {}` |  |

## 実機での挙動
<!-- CHK:BEGIN -->
