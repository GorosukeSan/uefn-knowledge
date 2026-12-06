# score_manager_device.SetToAgentScore

> 要約: 次回のアクティベーションで付与されるスコアを `Agent` の現在のスコアに設定する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Sets the score to be awarded by the next activation to `Agent`'s current score.
SetToAgentScore<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
