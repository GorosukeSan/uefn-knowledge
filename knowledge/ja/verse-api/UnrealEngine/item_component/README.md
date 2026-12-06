# item_component

> 要約: アイテムとして扱うエンティティに付けるコンポーネント。インベントリ操作に必須。インベントリ変更と装備変更のイベントを持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Itemization`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Anything using this component should be considered an item. Required to interact with inventories.
item_component<native><public> := class<final_super>(component):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ChangeInventoryEvent` | `ChangeInventoryEvent<native><final><public>:listenable(change_inventory_result) = external {}` | Broadcast when this item changes inventory. |
| `ChangeEquippedEvent` | `ChangeEquippedEvent<native><final><public>:listenable(change_equipped_result) = external {}` | Broadcast when this item is equipped or unequipped. |
| `Categories` `@editable` | `Categories<native><public>:[]item_category = external {}` | Add one or more category instances to help define and organize this item. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [OnEndSimulation](OnEndSimulation.md) |  |
| [GetParentInventory](GetParentInventory.md) | Returns the inventory_component this item currently resides in. Fails if it cannot find a valid parent inventory. |
| [IsEquipped](IsEquipped.md) | Succeeds if this item is considered currently within an inventory and equipped. |
| [Equip](Equip.md) | Attempts to equip this item within the inventory it is currently in. Fails if not in an inventory or if equip_item_query |
| [Unequip](Unequip.md) | Attempts to unequip this item. Fails if not in an inventory, not currently equipped or if unequip_item_query_event conta |
| [Drop](Drop.md) | Removes the item from its inventory and places it in the simulation world. Works on orphaned items i.e. outside the worl |
| [PickUp](PickUp.md) | Fails if this item is already in an inventory, or the inventory cannot accept the item. |
| [CanEquip](CanEquip.md)（拡張） |  |
| [CanUnequip](CanUnequip.md)（拡張） |  |
