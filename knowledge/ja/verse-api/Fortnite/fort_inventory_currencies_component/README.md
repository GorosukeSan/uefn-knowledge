# fort_inventory_currencies_component

> 要約: ゴールドのような通貨のインベントリです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Itemization`

## 使いどころ
所持金を画面に出す、買い物の前に足りるかを調べる、といったときに中身の`StackSize`を読みます。枠の上限はありません。

通貨でない物は入りません。自作の`held_item_template`を`AddItem`するとエラーになりました（v44.00）。

## 宣言
```verse
# `fort_inventory_currencies_component` is the inventory for Fortnite currencies.
fort_inventory_currencies_component<native><public> := class<final>(fort_inventory_component):
```

## 関連
- [fort_inventory_component（共通の説明）](../fort_inventory_component/README.md)
