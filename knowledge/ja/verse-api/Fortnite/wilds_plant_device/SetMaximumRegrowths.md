# wilds_plant_device.SetMaximumRegrowths

> 要約: 植物が、弾を発射した後や破壊された後に再成長できる回数を設定する。デバイスの生存期間全体に適用され、`Enable` と `Disable` の影響を受けない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets how many times the plant can regrow after launching a projectile or being destroyed.
# * This applies across the device’s entire lifetime and is unaffected by *Enable* and *Disable*.
# * This value is clamped.
SetMaximumRegrowths<public>(MaximumRegrowths:int):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- 値は範囲内に制限される。
