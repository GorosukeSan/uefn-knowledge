# item_granter_device

> 要約: `agent` にアイテムを付与するデバイス。アイテムは `agent` の位置に落とすか、インベントリに直接追加できる。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to grant items to `agent`s. Items can either be dropped at the `agent`'s location or added directly to their inventory.
item_granter_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DefaultItemCount` | `var DefaultItemCount<public>:int = external {}` | Gets or sets the default number of items that will be awarded for all items in the Item Granter that have not been overwritten. `Count` must be greater than 0. |
| `ItemGrantedEvent` | `ItemGrantedEvent<public>:listenable(agent) = external {}` | Signaled when an item is granted to an `agent`. Sends the `agent` that was granted the item. |
| `GrantItemWithCountEvent` | `GrantItemWithCountEvent<public>:listenable(tuple(agent, int)) = external {}` | Signaled when an item is granted to an `agent`. Sends the `agent` that was granted the item, as well as the number of items granted. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [ClearSaveData](ClearSaveData.md) | Clears saved data for `Agent`, preventing them from receiving items while offline. This only works when *Grant While Off |
| [CycleToNextItem](CycleToNextItem.md) | Cycles to the next item. If *Grant on Cycle* is set `Agent` will be granted the item. |
| [CycleToPreviousItem](CycleToPreviousItem.md) | Cycles to the previous item. If *Grant on Cycle* is set `Agent` will be granted the item. |
| [CycleToRandomItem](CycleToRandomItem.md) | Cycles to a random item. If *Grant on Cycle* is set `Agent` will be granted the item. |
| [GrantItem](GrantItem.md) | Grants an item to `Agent`. |
| [GrantItemToAll](GrantItemToAll.md) | Grants an item without requiring an agent reference. This only works when *Receiving Players* is set to *All* or *Team I |
| [GrantItemIndex](GrantItemIndex.md) | Grants an item at a specific `ItemIndex` to an `Agent`. `Index` should be between `0` and the available item count - 1. |
| [GetItemIndex](GetItemIndex.md) | Returns the current Item Index that this device will grant when activated. |
| [GetItemGrantCountAtIndex](GetItemGrantCountAtIndex.md) | Returns the number of items this Item Granter will award for the item at the specified `Index`. This will return 0 if `I |
| [SetItemGrantCountAtIndex](SetItemGrantCountAtIndex.md) | Sets the number of items this Item Granter will award for the item at the specified `ItemIndex`. `Count` must be greater |
| [RestockItems](RestockItems.md) | Restocks this device back to its starting inventory count. |
| [SetNextItem](SetNextItem.md) | Sets the next item to be granted. * `Index` should be between `0` and the available item count - 1. * Calling `SetNextIt |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `置いたままの番号・番号ごとの数・既定の数` → `index=0 counts[0..3]=0,0,0,0 defaultCount=0`
