# race_checkpoint_device.SetAsCurrentCheckpoint

> 要約: このチェックポイントを `Agent` の現在のチェックポイントに設定する。`Agent` がまだこのチェックポイントを通過していない場合にのみ機能する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Sets this checkpoint as the current checkpoint for `Agent`. This only functions if `Agent` has not already passed this checkpoint.
SetAsCurrentCheckpoint<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
