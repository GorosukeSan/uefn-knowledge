# switch_device.SetInteractionTime

> 要約: 押して切り替えるまでの長押し時間（秒）を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the *Interaction Time* required to activate this device (in seconds).
SetInteractionTime<public>(Time:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetInteractionTime(1.5) → GetInteractionTime、元に戻す` → `before=0.000000 after=1.500000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setinteractiontime_example := class(creative_device):
    @editable
    Device:switch_device = switch_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetInteractionTime(1.5)
```
