# healing_cactus_device

> 要約: 破裂させると近くのプレイヤーを回復する実がなる、回復サボテンを作るデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Use to create a cactus with healing fruits that can be burst to heal nearby players.
healing_cactus_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `GrowEvent` | `GrowEvent<public>:listenable(tuple()) = external {}` | Triggers when the plant grows. |
| `BurstEvent` | `BurstEvent<public>:listenable(?agent) = external {}` | Triggers when the plant bursts, passing in the triggering `agent`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables the device to allow interaction and let it grow. |
| [Disable](Disable.md) | Disables the device to prevent interaction and growth. |
| [Grow](Grow.md) | Grows the plant if the device is enabled. If `Infinite Regrowths` is `false`, this is limited by `Maximum Regrowths`. If |
| [Burst](Burst.md) | Burst the plant if the device is enabled, passing in the triggering `agent`. If there is no triggering `agent`, players |
