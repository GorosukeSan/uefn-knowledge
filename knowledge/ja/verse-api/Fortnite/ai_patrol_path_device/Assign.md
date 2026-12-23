# ai_patrol_path_device.Assign

> 要約: `Patroller` のAIをこの巡回パスに割り当てる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Assign an AI to this patrol path.
Assign<public>(Patroller:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Patroller` のAIをこの巡回パスに割り当てる。
assign_example := class(creative_device):
    @editable
    Target:ai_patrol_path_device = ai_patrol_path_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Assign(Agent)
```
