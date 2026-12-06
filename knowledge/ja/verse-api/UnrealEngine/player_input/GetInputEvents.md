# player_input.GetInputEvents

> 要約: `ActionToBind` に対応する `input_events(t)` を返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/ControlInput`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
GetInputEvents<native><public>(ActionToBind:input_action(t) where t:type):(/UnrealEngine.com/ControlInput:)input_events(t)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
