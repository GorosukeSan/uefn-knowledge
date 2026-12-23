# ai_patrol_path_device.GoToNextPatrolGroup

> 要約: `Patroller` に、既定の巡回パスグループではなく「次の巡回パスグループ」に従うよう命じる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Commands patroller to follow the *Next Patrol Path Group* instead of the default *Patrol Path Group*.
GoToNextPatrolGroup<public>(Patroller:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Patroller` に、既定の巡回パスグループではなく「次の巡回パスグループ」に従うよう命じる。
gotonextpatrolgroup_example := class(creative_device):
    @editable
    Target:ai_patrol_path_device = ai_patrol_path_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.GoToNextPatrolGroup(Agent)
```
