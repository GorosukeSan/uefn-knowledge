# firefly_spawner_device

> 要約: `agent` が集められるホタルをスポーンするデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to spawn fireflies that can be collected by `agent`s.
firefly_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a firefly is collected.
    # Sends the `agent` collected the firefly.
    OnFirefliesCollected<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Spawns new fireflies. The previous fireflies will be destroyed before a new fireflies spawn.
    (/Fortnite.com/Devices/firefly_spawner_device:)Respawn<public>():void = external {}

    # Resets respawn count.
    ResetRespawnCount<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `OnFirefliesCollected` | `OnFirefliesCollected<public>:listenable(agent) = external {}` | firefly が集められたときに通知する。firefly を集めた `agent` を渡す。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `Respawn` | 新しいホタルをスポーンする。以前のホタルは新規スポーンの前に破棄される。 |
| `ResetRespawnCount` | リスポーン回数をリセットする。 |
