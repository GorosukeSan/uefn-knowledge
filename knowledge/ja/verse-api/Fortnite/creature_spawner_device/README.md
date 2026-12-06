# creature_spawner_device

> 要約: 指定した間隔で、カスタマイズ可能な種類のクリーチャーを1ウェーブ以上スポーンするデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to spawn one or more waves of creatures of customizable types at selected time intervals.
creature_spawner_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `SpawnedEvent` | `SpawnedEvent<public>:listenable(agent) = external {}` | Signaled when a creature is spawned. Sends the `agent` creature who was spawned. |
| `EliminatedEvent` | `EliminatedEvent<public>:listenable(device_ai_interaction_result) = external {}` | Signaled when a creature is eliminated. `Source` is the `agent` that has eliminated the creature. If the creature was eliminated by a non-agent then `Source` is |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SpawnAt](SpawnAt.md) | Spawn a creature at the given position. When Rotation is not provided, it will default to the Device's rotation. Returns |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [DestroySpawner](DestroySpawner.md) | Destroys this device. |
| [EliminateCreatures](EliminateCreatures.md) | Eliminates all creatures spawned by this device. |
| [GetSpawnLimit](GetSpawnLimit.md) | Returns the spawn limit of the device. |
