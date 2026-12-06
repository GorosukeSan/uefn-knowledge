# automated_turret_device.SetActivationRange

> 要約: 動き出す距離（m、2〜100 に丸める）を設定する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the range in meters at which the turret will activate to `Range`.
# This is clamped between `2.0` and `100.0` meters.
SetActivationRange<public>(Range:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetActivationRange(5) → (30)` → `no error`
