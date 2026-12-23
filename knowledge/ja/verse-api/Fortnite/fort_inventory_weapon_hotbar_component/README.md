# fort_inventory_weapon_hotbar_component

> 要約: UEFN における Fortnite の武器とガジェット用インベントリ。`fort_inventory_component` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Itemization`

## 宣言
```verse
# `fort_inventory_weapon_hotbar_component` is the UEFN inventory for Fortnite weapons and gadgets. N.B. This inventory has the lowest priority and Items that do not have the WorldItem category will only be added to it if there is no space in any other valid inventory.
fort_inventory_weapon_hotbar_component<native><public> := class<final>(fort_inventory_component):
    # Sets the total number of slots.
    SetMaxSlots<native><public>(InNumSlots:int):void
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetMaxSlots](SetMaxSlots.md) | Sets the total number of slots. |

## 挙動のまとめ
- `class<final>(fort_inventory_component)`。プレイヤーの持ち物にあるものは player の子孫から `FindDescendantComponents` で探す。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `武器ホットバーに入れたアサルトライフルを Equip して GetEquippedItems` → `weaponEquip=ok equippedCount=1`
