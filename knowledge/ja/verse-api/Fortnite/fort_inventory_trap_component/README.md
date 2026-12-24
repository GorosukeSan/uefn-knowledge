# fort_inventory_trap_component

> 要約: 設置するトラップのインベントリです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Itemization`

## 使いどころ
トラップを配った数を確かめる、残りを回収する、といったときに探します。枠の上限はありません。武器ホットバーとは別なので、武器の枠がいっぱいでも関係なく持てます。

自作の`held_item_template`は入りませんでした（v44.00）。

## 宣言
```verse
# `fort_inventory_trap_component` is the UEFN inventory for the Fortnite trap slot.
fort_inventory_trap_component<native><public> := class<final>(fort_inventory_component):
```

## 関連
- [fort_inventory_component（共通の説明）](../fort_inventory_component/README.md)
