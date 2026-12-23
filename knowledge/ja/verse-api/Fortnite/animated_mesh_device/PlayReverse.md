# animated_mesh_device.PlayReverse

> 要約: アニメーションの逆再生を開始、または再開する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Starts or resumes reverse playback of the animation.
PlayReverse<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# アニメーションの逆再生を開始、または再開する。
playreverse_example := class(creative_device):
    @editable
    Target:animated_mesh_device = animated_mesh_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.PlayReverse()
```
