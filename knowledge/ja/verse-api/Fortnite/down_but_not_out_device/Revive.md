# down_but_not_out_device.Revive

> 要約: `Agent` が「ダウン状態（down but not out）」なら健康な状態に戻す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Sets the `Agent` to the `healthy` player state if they are in the `down but not out` player state.
Revive<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
