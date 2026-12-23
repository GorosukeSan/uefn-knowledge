# player_spawner_device

> 要約: 島に `agent` をスポーンするデバイス。複数の `agent` をスポーンするには複数置く。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to spawn an `agent` on an island. Use multiple `player_spawner_device`s to spawn multiple `agent`s.
player_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` is spawned from this device.
    # Sends the `agent` that spawned.
    SpawnedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Spawn `Player` from this device.
    # Uses the device's `ShouldRespawnAlivePlayers` setting to control behavior when called on an alive player.
    # If the device is not a valid spawn for that player, they will respawn from a valid spawn device, or from skydive if none are found.
    SpawnPlayer<public>(Player:player):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `SpawnedEvent` | `SpawnedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` is spawned from this device. Sends the `agent` that spawned. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [SpawnPlayer](SpawnPlayer.md) | Spawn `Player` from this device. Uses the device's `ShouldRespawnAlivePlayers` setting to control behavior when called o |

## 実機での挙動
<!-- CHK:BEGIN -->
