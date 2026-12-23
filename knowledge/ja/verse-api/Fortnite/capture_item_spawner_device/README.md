# capture_item_spawner_device

> 要約: 旗などのゲーム目標となるアイテムを1つスポーンして追跡するデバイス。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawns and tracks a single item as a game objective (e.g. flag).
capture_item_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when spawned item is captured.
    # Sends the `agent` that captured the item.
    ItemCapturedEvent<public>:listenable(agent) = external {}

    # Signaled when spawned item is picked up.
    # Sends the `agent` that picked up the item.
    ItemPickedUpEvent<public>:listenable(agent) = external {}

    # Signaled when spawned item is dropped.
    # Sends the `agent` that dropped the item.
    ItemDroppedEvent<public>:listenable(agent) = external {}

    # Signaled when spawned item is returned.
    # Sends the `agent` that returned the item.
    ItemReturnedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ItemCapturedEvent` | `ItemCapturedEvent<public>:listenable(agent) = external {}` | Signaled when spawned item is captured. Sends the `agent` that captured the item. |
| `ItemPickedUpEvent` | `ItemPickedUpEvent<public>:listenable(agent) = external {}` | Signaled when spawned item is picked up. Sends the `agent` that picked up the item. |
| `ItemDroppedEvent` | `ItemDroppedEvent<public>:listenable(agent) = external {}` | Signaled when spawned item is dropped. Sends the `agent` that dropped the item. |
| `ItemReturnedEvent` | `ItemReturnedEvent<public>:listenable(agent) = external {}` | Signaled when spawned item is returned. Sends the `agent` that returned the item. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |

## 実機での挙動
<!-- CHK:BEGIN -->
