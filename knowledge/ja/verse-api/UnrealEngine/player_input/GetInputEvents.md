# player_input.GetInputEvents

> 要約: `ActionToBind` に対応する `input_events(t)` を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/ControlInput`

## 宣言
```verse
GetInputEvents<native><public>(ActionToBind:input_action(t) where t:type):(/UnrealEngine.com/ControlInput:)input_events(t)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AddInputMapping(TraversalMapping) → Space 2 回 → RemoveInputMapping → Space 2 回` → ActivationTriggeredEvent が 4 回・JumpedEvent 2 回 → 外した後はどちらも 0 回

## 例
```verse
using { /UnrealEngine.com/ControlInput }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

Watch(Input:player_input, Action:input_action(logic)):cancelable =
    Events := Input.GetInputEvents(Action)
    Events.ActivationTriggeredEvent.Subscribe(OnTriggered)

OnTriggered(Info:tuple(player, logic)):void =
    Print("input triggered")
```
