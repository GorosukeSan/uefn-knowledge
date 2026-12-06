# prop_mover_device.SetTargetSpeed

> 要約: プロップが目的地まで移動する速度（メートル毎秒）を設定する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Sets the speed (in meters per second) at which the prop will move to its destination.
SetTargetSpeed<public>(Speed:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
