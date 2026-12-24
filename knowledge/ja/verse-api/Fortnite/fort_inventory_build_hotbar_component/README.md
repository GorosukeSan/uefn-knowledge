# fort_inventory_build_hotbar_component

> 要約: 建築の道具（壁・床・階段・屋根）のインベントリです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Itemization`

## 使いどころ
中身を出し入れする場面はほとんどありません。最初から道具が4つ入っていて、枠も4つです（v44.00）。

建築を禁止したいだけなら、道具を外すより先に、アイランド設定の建築の項目を見てください。中の道具は`CanRemoveItem`が成功しましたが、どれも装備中の扱いではなかったので、「今建築中か」をここから知ることはできませんでした（v44.00）。

## 宣言
```verse
# `fort_inventory_build_hotbar_component` is the UEFN inventory for Fortnite build tools.
fort_inventory_build_hotbar_component<native><public> := class<final>(fort_inventory_component):
```

## 関連
- [fort_inventory_component（共通の説明）](../fort_inventory_component/README.md)
