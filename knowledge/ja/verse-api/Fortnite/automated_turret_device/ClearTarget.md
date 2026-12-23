# automated_turret_device.ClearTarget

> 要約: 標的を外して探し直す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Clears the turret's current target and returns the turret to searching for targets.
# * If the current target is still in range, it'll likely be the best target, and will be reacquired.
# * Combine with disabled targeting for best results.
ClearTarget<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetTarget(P) → TargetLostEvent を購読して ClearTarget` → `before=none after=none targetLostEvents=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 標的を外して探し直す。
cleartarget_example := class(creative_device):
    @editable
    Target:automated_turret_device = automated_turret_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.ClearTarget()
```
