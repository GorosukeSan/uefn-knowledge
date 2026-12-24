# fort_inventory_resources_component

> 要約: 木材・石材・金属といった建築素材のインベントリです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Itemization`

## 使いどころ
素材を使う自作の設備で、持っている数を調べて減らすときに使います。数は中のアイテムの`stackable_component`で読みます。枠の上限はありません。

素材でない物は受け付けず、アサルトライフルを入れようとするとエラーが返りました（v44.00）。

## 宣言
```verse
# `fort_inventory_resources_component` is the inventory for Fortnite resources.
fort_inventory_resources_component<native><public> := class<final>(fort_inventory_component):
```

## 関連
- [fort_inventory_component（共通の説明）](../fort_inventory_component/README.md)
- [stackable_component](../../Verse/stackable_component/README.md)
