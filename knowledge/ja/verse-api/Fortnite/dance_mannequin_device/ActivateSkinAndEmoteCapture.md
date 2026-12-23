# dance_mannequin_device.ActivateSkinAndEmoteCapture

> 要約: `Agent` のスキンとエモートでホログラムを有効にする。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Activates the hologram using `Agent`'s skin and emotes.
ActivateSkinAndEmoteCapture<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Agent` のスキンとエモートでホログラムを有効にする。
activateskinandemotecapture_example := class(creative_device):
    @editable
    Target:dance_mannequin_device = dance_mannequin_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.ActivateSkinAndEmoteCapture(Agent)
```
