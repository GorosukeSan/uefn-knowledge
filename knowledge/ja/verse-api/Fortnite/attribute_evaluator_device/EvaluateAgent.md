# attribute_evaluator_device.EvaluateAgent

> 要約: `Agent` がデバイスに設定された条件（撃破数やスコアなど）を満たすか判定し、結果に応じて `PassEvent` か `FailEvent` を発火する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Tests whether the specified agent satisfies the required conditions specified on the device (e.g. eliminations/score), and fires either the `PassEvent` or `FailEvent` accordingly.
EvaluateAgent<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Agent` がデバイスに設定された条件（撃破数やスコアなど）を満たすか判定し、結果に応じて `PassEvent` か `FailEvent` を発火する。
evaluateagent_example := class(creative_device):
    @editable
    Target:attribute_evaluator_device = attribute_evaluator_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.EvaluateAgent(Agent)
```
