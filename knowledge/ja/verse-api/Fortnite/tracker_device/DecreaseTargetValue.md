# tracker_device.DecreaseTargetValue

> 要約: agent の目標値を 1 減らす。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Decreases the target value for `Agent` by 1.
DecreaseTargetValue<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Assign → DecreaseTargetValue(P) → GetTarget` → `target=10->9`
