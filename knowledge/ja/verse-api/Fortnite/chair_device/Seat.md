# chair_device.Seat

> 要約: 要件を満たす場合に `Agent` をこのチェアに座らせる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Makes `Agent` sit on this chair if they meet the requirements.
Seat<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 要件を満たす場合に `Agent` をこのチェアに座らせる。
seat_example := class(creative_device):
    @editable
    Target:chair_device = chair_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Seat(Agent)
```
