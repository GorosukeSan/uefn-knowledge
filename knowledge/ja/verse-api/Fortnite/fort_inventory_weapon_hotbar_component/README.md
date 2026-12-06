# fort_inventory_weapon_hotbar_component

> 要約: UEFN における Fortnite の武器とガジェット用インベントリ。`fort_inventory_component` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Itemization`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# `fort_inventory_weapon_hotbar_component` is the UEFN inventory for Fortnite weapons and gadgets. N.B. This inventory has the lowest priority and Items that do not have the WorldItem category will only be added to it if there is no space in any other valid inventory.
fort_inventory_weapon_hotbar_component<native><public> := class<final>(fort_inventory_component):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetMaxSlots](SetMaxSlots.md) | Sets the total number of slots. |
