# vending_machine_device

> 要約: アイテムを保持してスポーンさせる自動販売機デバイス。アイテムごとに任意のコストを設定でき、最大3つを持ち、ピッケルで叩くと切り替わる。`ItemSpawnedEvent` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Holds and spawns items, with an optional cost for each item. Can hold up to three items, and `agent`s can cycle between these by hitting the machine with their pickaxe.
vending_machine_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an item is spawned from this device.
    # Sends the `agent` that used this device.
    ItemSpawnedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Cycles the screen to show the next item.
    CycleToNextItem<public>():void = external {}

    # Spawns an item.
    SpawnItem<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ItemSpawnedEvent` | `ItemSpawnedEvent<public>:listenable(agent) = external {}` | Signaled when an item is spawned from this device. Sends the `agent` that used this device. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [CycleToNextItem](CycleToNextItem.md) | Cycles the screen to show the next item. |
| [SpawnItem](SpawnItem.md) | Spawns an item. |

## 実機での挙動
<!-- CHK:BEGIN -->
