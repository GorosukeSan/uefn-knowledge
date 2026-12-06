# inventory_component.RemoveItem

> 要約: アイテムをインベントリから外す。結果は result（成功なら外した量など）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Removes an item from this inventory or its descendent inventories. Fails if the item could not be removed.
RemoveItem<native><final><public>(Item:entity)<transacts>:result(remove_item_result, []remove_item_error)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AddItem した item を RemoveItem ×2` → `first=ok amount=1 second=error items=0 itemInScene=false`
