# timed_objective_device.Pause

> 要約: `Agent` をこのデバイスと操作したユーザーとして、目標を一時停止する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Pauses the objective with `Agent` acting as the user the interacted this device.
Pause<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
