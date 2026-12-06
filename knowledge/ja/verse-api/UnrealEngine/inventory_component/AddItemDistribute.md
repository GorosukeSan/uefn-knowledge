# inventory_component.AddItemDistribute

> 要約: アイテムを、このインベントリか中にある入れ子のインベントリのうち入れられるところへ入れる。結果は result。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Adds the item to this inventory, including sub-inventories. Fails if no items could be added.
AddItemDistribute<native><final><public>(Item:entity, ?AllowMergeItems:logic = external {})<transacts>:result(add_item_result, []add_item_error)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `入れ子のインベントリ Sub を持つ Inv に AddItemDistribute` → `subAdded=ok distribute=ok added=1 placedIn=Inv invItems=2 subItems=0`
