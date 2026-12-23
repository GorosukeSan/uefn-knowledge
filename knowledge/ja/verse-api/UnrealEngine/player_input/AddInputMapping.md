# player_input.AddInputMapping

> 要約: `InputMapping` を追加する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/ControlInput`

## 宣言
```verse
AddInputMapping<native><public>(InputMapping:input_mapping):void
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

Enable(Input:player_input, Mapping:input_mapping):void =
    Input.AddInputMapping(Mapping)
```
