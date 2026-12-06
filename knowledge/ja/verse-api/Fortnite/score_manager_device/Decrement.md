# score_manager_device.Decrement

> 要約: 次回のアクティベーションで付与されるスコア量を `1` 減らす。`Agent` を渡さないオーバーロードもある。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Decrements the score quantity to be awarded by the next activation by `1`.
Decrement<public>(Agent:agent):void = external {}

# Decrements the score quantity to be awarded by the next activation by `1`.
Decrement<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
