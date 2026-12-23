# boost_pad_rocketracing_device.Disable

> 要約: このデバイスを無効にする。無効の間は上を走る Rocket Racing ビークルに影響しない。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disable this device. While disabled, this will not affect Rocket Racing Vehicles driving over it.
Disable<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このデバイスを無効にする。無効の間は上を走る Rocket Racing ビークルに影響しない。
disable_example := class(creative_device):
    @editable
    Target:boost_pad_rocketracing_device = boost_pad_rocketracing_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Disable()
```
