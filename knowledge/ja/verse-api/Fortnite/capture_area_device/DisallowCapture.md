# capture_area_device.DisallowCapture

> 要約: 占領できないようにする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disallows this device from being captured.
DisallowCapture<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `DisallowCapture → GiveControl(P)` → `giveControlWhileDisallowed events=1`
<!-- CHK:BEGIN -->

## 注意点
- DisallowCapture 中でも GiveControl(P) で ControlChangeEvent が 1 回出た。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 占領できないようにする。
disallowcapture_example := class(creative_device):
    @editable
    Target:capture_area_device = capture_area_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.DisallowCapture()
```
