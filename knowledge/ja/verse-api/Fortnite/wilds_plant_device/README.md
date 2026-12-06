# wilds_plant_device

> 要約: プレイヤーが起爆して打ち上げられる爆発する実を持つ植物を作るデバイス。成長・爆発・打ち上げのイベントを持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to create plants with explosive pods that players can detonate and launch.
wilds_plant_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `GrowEvent` | `GrowEvent<public>:listenable(tuple()) = external {}` | Triggers whenever the plant grows. |
| `ExplodeEvent` | `ExplodeEvent<public>:listenable(?agent) = external {}` | Triggers whenever the plant or launched projectile explodes. * Sends the `agent` that initially launched the projectile or triggered an immediate explosion. * S |
| `LaunchEvent` | `LaunchEvent<public>:listenable(?agent) = external {}` | Triggers whenever the plant launches a projectile. * Sends the `agent` that triggered this event. * Sends `false` if no `agent` is found. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables the device to allow interaction and let it grow. |
| [Disable](Disable.md) | Disables the device to prevent interaction and growth. |
| [Grow](Grow.md) | Grows the plant if the device is enabled. If *Infinite Regrowths* is `false`, this is limited by *Maximum Regrowths*. |
| [Explode](Explode.md) | Detonates the plant if the device is enabled. |
| [SetInfiniteRegrowths](SetInfiniteRegrowths.md) | Sets whether the plant can always regrow after launching a projectile or being destroyed. |
| [SetMaximumRegrowths](SetMaximumRegrowths.md) | Sets how many times the plant can regrow after launching a projectile or being destroyed. * This applies across the devi |
