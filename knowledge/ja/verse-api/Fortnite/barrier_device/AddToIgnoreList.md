# barrier_device.AddToIgnoreList

> 要約: Barrier が無視する `agent` のリストに `Agent` を追加する。Ignore Team や Ignore Class の設定とは別に働く。弾丸には影響しない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Adds the specified `agent` to a list of additional `agent`s that the Barrier should ignore. This list is in addition to the Ignore Team and Ignore Class options. Note: Has no effect on bullets.
AddToIgnoreList<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- 弾丸には効果なし
