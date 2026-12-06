# inventory_component.CanRemoveItem

> 要約: RemoveItem できるかだけを調べる（外さない）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Returns a failure reason if the provided item is not present or cannot be removed.
(Inventory:inventory_component).CanRemoveItem<native><public>(Item:entity)<transacts>:result(false, []remove_item_error)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `inventory_component` の値に対して `X.CanRemoveItem(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `入れる前 / 入れた後の CanRemoveItem` → `notInInventory=error inInventory=ok itemsAfter=1`
