# objective_device.ActivateObjectivePulse

> 要約: `Agent`の位置から、このデバイスの方向を指す目標パルスを起動する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Activates an objective pulse at `Agent`'s location pointing toward this device.
ActivateObjectivePulse<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ActivateObjectivePulse(P)` → `no error`
