# vehicle_spawner_baller_device

> 要約: `vehicle_spawner_device` を継承し、Ballerを設定してスポーンさせるデバイス。エネルギー切れを知らせる `OutOfEnergyEvent` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Specialized `vehicle_spawner_device` that allows a Baller vehicle to be configured and spawned.
vehicle_spawner_baller_device<public> := class<concrete><final>(vehicle_spawner_device):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `OutOfEnergyEvent` | `OutOfEnergyEvent<public>:listenable(tuple()) = external {}` | Signaled when the vehicle runs out of energy. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [RefillEnergy](RefillEnergy.md) | Refills the vehicle's energy. |
