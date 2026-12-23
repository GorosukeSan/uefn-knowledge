# wilds_plant_device.SetMaximumRegrowths

> 要約: 植物が、弾を発射した後や破壊された後に再成長できる回数を設定する。デバイスの生存期間全体に適用され、`Enable` と `Disable` の影響を受けない。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets how many times the plant can regrow after launching a projectile or being destroyed.
# * This applies across the device’s entire lifetime and is unaffected by *Enable* and *Disable*.
# * This value is clamped.
SetMaximumRegrowths<public>(MaximumRegrowths:int):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 注意点
- 値は範囲内に制限される。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setmaximumregrowths_example := class(creative_device):
    @editable
    Device:wilds_plant_device = wilds_plant_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetMaximumRegrowths(3)
```
