# day_sequence_device.FadeOut

> 要約: `FadeSpeed` の速度でこのデバイスの視覚効果をフェードアウトする。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Fades out this device's visual effects at the speed set by `FadeSpeed`.
FadeOut<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- v44.00: `IsEnabled → Disable → IsEnabled → Enable → IsEnabled → FadeOut → FadeIn` → `start=1 disable=0 enable=1`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `FadeSpeed` の速度でこのデバイスの視覚効果をフェードアウトする。
fadeout_example := class(creative_device):
    @editable
    Target:day_sequence_device = day_sequence_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.FadeOut()
```
