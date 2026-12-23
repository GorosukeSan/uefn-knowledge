# wilds_plant_device.SetInfiniteRegrowths

> 要約: 植物が、弾を発射した後や破壊された後に常に再成長できるかどうかを設定する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets whether the plant can always regrow after launching a projectile or being destroyed.
SetInfiniteRegrowths<public>(InfiniteRegrowths:logic):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setinfiniteregrowths_example := class(creative_device):
    @editable
    Device:wilds_plant_device = wilds_plant_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetInfiniteRegrowths(true)
```
