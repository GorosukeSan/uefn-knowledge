# prop_mover_device.SetTargetSpeed

> 要約: プロップが目的地まで移動する速度（メートル毎秒）を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the speed (in meters per second) at which the prop will move to its destination.
SetTargetSpeed<public>(Speed:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、代表値と負の値を読み返し（負は 0.25））: `GetTargetDistance・GetTargetSpeed の既定 → SetTargetDistance(7.5)・(-2) → SetTargetSpeed(3)・(-1) → 読み返し → 戻す` → `dist0=20.000000 set7.5=7.500000 setNeg=0.250000 speed0=5.000000 set3=3.000000 setNeg=0.250000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

settargetspeed_example := class(creative_device):
    @editable
    Device:prop_mover_device = prop_mover_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetTargetSpeed(2.0)
```
