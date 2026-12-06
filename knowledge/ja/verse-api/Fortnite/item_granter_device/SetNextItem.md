# item_granter_device.SetNextItem

> 要約: 次に付与するアイテムを`Index`で設定する。無効なインデックスを渡すと何もしない。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the next item to be granted.
# * `Index` should be between `0` and the available item count - 1.
# * Calling `SetNextItem` with an invalid index will do nothing.
SetNextItem<public>(Index:int):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetNextItem(1) / SetNextItem(99) → GetItemIndex、元に戻す` → `before=0 set1=0 set99=0`

## 注意点
- `Index`は0からアイテム数-1の範囲。
