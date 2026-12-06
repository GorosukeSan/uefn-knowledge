# capture_item_spawner_device

> 要約: 旗などのゲーム目標となるアイテムを1つスポーンして追跡するデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Spawns and tracks a single item as a game objective (e.g. flag).
capture_item_spawner_device<public> := class<concrete><final>(creative_device_base):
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
