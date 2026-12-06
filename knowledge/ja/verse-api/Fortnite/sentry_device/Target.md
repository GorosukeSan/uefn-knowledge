# sentry_device.Target

> 要約: セントリーに `Agent` を標的にさせる。セントリーと同じチームのエージェントは標的にしない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Sets the sentry to target `Agent`. The sentry will not target agents on the same team as the sentry.
Target<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
