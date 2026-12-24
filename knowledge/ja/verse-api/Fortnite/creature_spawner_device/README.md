# creature_spawner_device

> 要約: 指定した間隔で、カスタマイズ可能な種類のクリーチャーを1ウェーブ以上スポーンするデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to spawn one or more waves of creatures of customizable types at selected time intervals.
creature_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a creature is spawned.
    # Sends the `agent` creature who was spawned.
    SpawnedEvent<public>:listenable(agent) = external {}

    # Spawn a creature at the given position. When Rotation is not provided, it will default to the Device's rotation.
    # Returns the agent spawned or false if the device has reached its maximum spawn count.
    # This function is `<suspends>` because it takes time to load the creature before it can be returned.
    SpawnAt<public>(Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:?(/Verse.org/SpatialMath:)rotation = external {})<suspends>:?agent = external {}

    # Signaled when a creature is eliminated.
    #  `Source` is the `agent` that has eliminated the creature. If the creature was eliminated by a non-agent then `Source` is 'false'.
    #  `Target` is the creature that was eliminated.
    EliminatedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Destroys this device.
    DestroySpawner<public>():void = external {}

    # Eliminates all creatures spawned by this device.
    EliminateCreatures<public>():void = external {}

    # Returns the spawn limit of the device.
    GetSpawnLimit<public>()<transacts>:int = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `SpawnedEvent` | `SpawnedEvent<public>:listenable(agent) = external {}` | creature が生成されたときに通知する。生成された creature の `agent` を渡す。 |
| `EliminatedEvent` | `EliminatedEvent<public>:listenable(device_ai_interaction_result) = external {}` | creature が排除されたときに通知する。`Source` は creature を排除した `agent` である。agent 以外に排除された場合、`Source` は 'false' になる。`Target` は排除された creature である。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `SpawnAt` | 指定位置にクリーチャーをスポーンし、スポーンした `agent` を返す。最大スポーン数に達していれば false を返す。回転を省略するとデバイスの回転を使う。ロードに時間がかかるため待機する（`<suspends>`）。 |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `DestroySpawner` | このデバイスを破棄する。 |
| `EliminateCreatures` | このデバイスがスポーンしたクリーチャーをすべて倒す。 |
| `GetSpawnLimit` | デバイスのスポーン上限数を返す。 |
