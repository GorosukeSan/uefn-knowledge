# capture_area_device.Reset

> 要約: 全チームの占領を解く。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resets control of this device for all teams.
(/Fortnite.com/Devices/capture_area_device:)Reset<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GiveControl(P) → Reset（NeutralizeEvent が出るか）→ もう一度 GiveControl(P)` → `neutralizeEventsOnReset=0 giveControlAgainEvents=1`
<!-- CHK:BEGIN -->

## 注意点
- Reset では NeutralizeEvent は出ない。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 全チームの占領を解く。
reset_example := class(creative_device):
    @editable
    Target:capture_area_device = capture_area_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Reset()
```
