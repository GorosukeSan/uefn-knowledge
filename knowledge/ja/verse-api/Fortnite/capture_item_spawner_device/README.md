# capture_item_spawner_device

> 要約: 旗などのゲーム目標となるアイテムを1つスポーンして追跡するデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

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
| `ItemCapturedEvent` | `ItemCapturedEvent<public>:listenable(agent) = external {}` | 生成されたアイテムが確保されたときに通知する。アイテムを確保した `agent` を渡す。 |
| `ItemPickedUpEvent` | `ItemPickedUpEvent<public>:listenable(agent) = external {}` | 生成されたアイテムが拾われたときに通知する。アイテムを拾った `agent` を渡す。 |
| `ItemDroppedEvent` | `ItemDroppedEvent<public>:listenable(agent) = external {}` | 生成されたアイテムが落とされたときに通知する。アイテムを落とした `agent` を渡す。 |
| `ItemReturnedEvent` | `ItemReturnedEvent<public>:listenable(agent) = external {}` | 生成されたアイテムが戻されたときに通知する。アイテムを戻した `agent` を渡す。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
