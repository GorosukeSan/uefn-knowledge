# item_spawner_device

> 要約: プレイヤーが拾って使えるアイテムを設定してスポーンするデバイス。`base_item_spawner_device` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to configuration and spawn items that players can pick up and use.
item_spawner_device<public> := class<concrete><final>(base_item_spawner_device):
    # Cycles device to next configured item.
    CycleToNextItem<public>():void = external {}

    # Spawns the current item.
    SpawnItem<public>():void = external {}

    # Sets device *Respawn Item on Timer* option (see `SetTimeBetweenSpawns`)
    SetEnableRespawnTimer<public>((local:)Respawn:logic):void = external {}

    # Returns device *Respawn Item on Timer* option (see `SetTimeBetweenSpawns`)
    GetEnableRespawnTimer<public>()<transacts>:logic = external {}

    # Sets the *Time Between Spawns* (in seconds) after an item is collected before the next is spawned, if this device has *Respawn Item on Timer* enabled (see `SetEnableRespawnTimer`)
    SetTimeBetweenSpawns<public>(Time:float):void = external {}

    # Returns the *Time Between Spawns* (in seconds) after an item is collected before the next is spawned, if this device has *Respawn Item on Timer* enabled (see `SetEnableRespawnTimer`)
    GetTimeBetweenSpawns<public>()<transacts>:float = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [CycleToNextItem](CycleToNextItem.md) | Cycles device to next configured item. |
| [SpawnItem](SpawnItem.md) | Spawns the current item. |
| [SetEnableRespawnTimer](SetEnableRespawnTimer.md) | Sets device *Respawn Item on Timer* option (see `SetTimeBetweenSpawns`) |
| [GetEnableRespawnTimer](GetEnableRespawnTimer.md) | Returns device *Respawn Item on Timer* option (see `SetTimeBetweenSpawns`) |
| [SetTimeBetweenSpawns](SetTimeBetweenSpawns.md) | Sets the *Time Between Spawns* (in seconds) after an item is collected before the next is spawned, if this device has *R |
| [GetTimeBetweenSpawns](GetTimeBetweenSpawns.md) | Returns the *Time Between Spawns* (in seconds) after an item is collected before the next is spawned, if this device has |
