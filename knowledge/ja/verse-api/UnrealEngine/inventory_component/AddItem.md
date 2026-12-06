# inventory_component.AddItem

> 要約: アイテム（item_component を持つ entity）をインベントリに入れる。結果は result（成功なら追加・変更されたアイテム）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Adds the item to this inventory only, ignoring sub-inventories. Fails if no items could be added.
AddItem<native><final><public>(Item:entity, ?AllowMergeItems:logic = external {})<transacts>:result(add_item_result, []add_item_error)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `空のインベントリに item 1 つを AddItem` → `ok=added=1 modified=0 items=1 parentIsInvEntity=true`
- 片側だけ確認（v44.00 実機）: `同じ item を 2 回 AddItem` → `first=ok second=ok items=1`
- 片側だけ確認（v44.00 実機）: `item_component の無い entity を AddItem` → `plain=error items=0`
