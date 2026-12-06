# firefly_spawner_device

> 要約: `agent` が集められるホタルをスポーンするデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to spawn fireflies that can be collected by `agent`s.
firefly_spawner_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `OnFirefliesCollected` | `OnFirefliesCollected<public>:listenable(agent) = external {}` | Signaled when a firefly is collected. Sends the `agent` collected the firefly. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Respawn](Respawn.md) | Spawns new fireflies. The previous fireflies will be destroyed before a new fireflies spawn. |
| [ResetRespawnCount](ResetRespawnCount.md) | Resets respawn count. |
